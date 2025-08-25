import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Avatar, Dropdown, Modal, Tabs, Progress, Card, Input, Form, Checkbox, Badge, Typography, Divider, message } from 'antd';
import { UserOutlined, LogoutOutlined, PlusOutlined, CloseOutlined, ReloadOutlined, SendOutlined, CheckOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { getUserInfo, clearUserData } from '../../utils/auth';
import ProfileModal from '../../components/student/ProfileModal';
import CreateOKRModal from '../../components/student/CreateOKRModal';

const { Header, Content } = Layout;
const { TabPane } = Tabs;
const { Title, Text, Paragraph } = Typography;

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState({});
  const [profileVisible, setProfileVisible] = useState(false);
  const [createOKRVisible, setCreateOKRVisible] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { type: 'ai', content: '您好！我是您的AI学习助手，我可以帮您解答学习问题，或者根据您的OKR进度推荐今日任务，试试问我"今天做什么？"' }
  ]);
  const [userInput, setUserInput] = useState('');
  const [taskCollapsed, setTaskCollapsed] = useState(false);
  const [okrList, setOkrList] = useState([
    {
      id: 1,
      title: '提高编程能力',
      createdAt: '2024-01-15',
      keyResults: [
        { id: 1, title: '完成10个算法练习题', current: 6, target: 10, progress: 60 },
        { id: 2, title: '学会React框架', current: 80, target: 100, progress: 80 },
        { id: 3, title: '开发一个完整项目', current: 0.3, target: 1, progress: 30 }
      ]
    },
    {
      id: 2,
      title: '提升英语水平',
      createdAt: '2024-01-20',
      keyResults: [
        { id: 4, title: '背诵500个单词', current: 225, target: 500, progress: 45 },
        { id: 5, title: '看10部英文电影', current: 2, target: 10, progress: 20 }
      ]
    }
  ]);
  
  const [todayTasks, setTodayTasks] = useState([
    { id: 1, title: '完成2道算法题', completed: false, priority: 'high', krId: 1 },
    { id: 2, title: '背诵20个英语单词', completed: false, priority: 'medium', krId: 4 },
    { id: 3, title: '观看英文电影30分钟', completed: false, priority: 'low', krId: 5 },
    { id: 4, title: '学习React Hooks', completed: true, priority: 'medium', krId: 2 }
  ]);

  useEffect(() => {
    const info = getUserInfo();
    if (info) {
      setUserInfo(info);
    }
  }, []);

  const handleLogout = () => {
    clearUserData();
    navigate('/login');
  };

  const handleSendMessage = () => {
    if (!userInput.trim()) return;
    
    // 添加用户消息到聊天历史
    const newChatHistory = [...chatHistory, { type: 'user', content: userInput }];
    setChatHistory(newChatHistory);
    
    // 处理特定问题 "今天做什么？"
    if (userInput.includes('今天做什么') || userInput.includes('今日任务')) {
      setTimeout(() => {
        setChatHistory([...newChatHistory, { 
          type: 'ai', 
          content: '根据您的OKR进度，我建议您今天可以完成以下任务：\n\n1. 完成2道算法题 - 这将帮助您提高编程能力\n2. 背诵20个英语单词 - 这将帮助您提升英语水平\n\n您想将这些任务添加到今日待办吗？' 
        }]);
      }, 1000);
    } else if (userInput.toLowerCase().includes('react hooks')) {
      setTimeout(() => {
        setChatHistory([...newChatHistory, { 
          type: 'ai', 
          content: 'React Hooks是React 16.8引入的新特性，它允许您在不编写类的情况下使用状态和其他React特性。\n\n最常用的Hooks包括：\n\n- useState: 用于在函数组件中添加状态\n- useEffect: 用于处理副作用，如数据获取、订阅等\n- useContext: 用于访问React上下文\n- useReducer: 用于复杂状态逻辑的状态管理\n\n您想了解哪个Hook的具体用法？' 
        }]);
      }, 1000);
    } else {
      // 通用回复
      setTimeout(() => {
        setChatHistory([...newChatHistory, { 
          type: 'ai', 
          content: '我理解您的问题。请允许我查询相关知识库...\n\n基于您的问题，我找到了一些相关信息。您是想了解更多关于"' + userInput + '"的内容吗？请提供更多细节，我可以给您更准确的回答。' 
        }]);
      }, 1000);
    }
    
    setUserInput('');
  };

  const handleTaskComplete = (taskId) => {
    // 更新任务完成状态
    const updatedTasks = todayTasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    setTodayTasks(updatedTasks);
    
    // 找到对应的任务和KR
    const completedTask = todayTasks.find(task => task.id === taskId);
    if (completedTask) {
      // 更新KR进度
      const updatedOkrList = okrList.map(okr => {
        const updatedKeyResults = okr.keyResults.map(kr => {
          if (kr.id === completedTask.krId) {
            // 根据任务完成情况增减进度
            let newProgress = completedTask.completed ? kr.progress - 10 : kr.progress + 10;
            // 确保进度在0-100之间
            newProgress = Math.max(0, Math.min(100, newProgress));
            
            // 计算新的current值
            const newCurrent = (newProgress / 100) * kr.target;
            
            // 检查是否达到100%
            if (newProgress === 100 && !completedTask.completed) {
              message.success(`恭喜！您已完成"${kr.title}"的目标！`);
            }
            
            return { ...kr, progress: newProgress, current: newCurrent };
          }
          return kr;
        });
        return { ...okr, keyResults: updatedKeyResults };
      });
      
      setOkrList(updatedOkrList);
    }
  };

  const userMenu = (
    <Menu>
      <Menu.Item key="profile" onClick={() => setProfileVisible(true)}>
        <UserOutlined /> 个人资料
      </Menu.Item>
      <Menu.Item key="logout" onClick={handleLogout}>
        <LogoutOutlined /> 退出登录
      </Menu.Item>
    </Menu>
  );

  const completedTasksCount = todayTasks.filter(task => task.completed).length;
  const totalTasksCount = todayTasks.length;

  return (
    <Layout className="app-container">
      <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Title level={4} style={{ margin: 0, marginRight: 16 }}>AIO</Title>
          <Text>仪表板</Text>
        </div>
        <Dropdown overlay={userMenu} placement="bottomRight">
          <Button type="text" icon={<UserOutlined />}>
            {userInfo.name || '用户'} <span style={{ fontSize: 12 }}>▼</span>
          </Button>
        </Dropdown>
      </Header>
      
      <Content className="dashboard-container">
        <div style={{ marginBottom: 24 }}>
          <Title level={3}>学习仪表板</Title>
          <Paragraph>欢迎回来，{userInfo.name || '同学'}！继续您的学习之旅</Paragraph>
        </div>
        
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 60%', marginRight: 24, minWidth: 300 }}>
            <Card 
              title={
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>我的OKR目标</span>
                  <Button 
                    type="primary" 
                    icon={<PlusOutlined />} 
                    onClick={() => setCreateOKRVisible(true)}
                  >
                    创建新目标
                  </Button>
                </div>
              } 
              className="okr-card"
            >
              {okrList.map(okr => (
                <div key={okr.id} style={{ marginBottom: 32 }}>
                  <Title level={4}>{okr.title}</Title>
                  <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>创建于 {okr.createdAt}</Text>
                  
                  {okr.keyResults.map(kr => (
                    <div key={kr.id} style={{ marginBottom: 16 }}>
                      <div style={{ marginBottom: 8 }}>{kr.title}</div>
                      <Progress 
                        percent={kr.progress} 
                        status={kr.progress === 100 ? "success" : "active"} 
                        style={{ marginBottom: 4 }}
                      />
                      <div className="okr-status">进度: {kr.current} / {kr.target}</div>
                    </div>
                  ))}
                </div>
              ))}
            </Card>
          </div>
          
          <div style={{ flex: '1 1 35%', minWidth: 300 }}>
            <Card 
              title={
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span>AI学习助手</span>
                    <Badge count="智能问答 · 任务推荐" style={{ backgroundColor: '#52c41a', marginLeft: 8 }} />
                  </div>
                  <Button 
                    type="text" 
                    icon={<ReloadOutlined />} 
                    onClick={() => {
                      setChatHistory([{ type: 'ai', content: '您好！我是您的AI学习助手，我可以帮您解答学习问题，或者根据您的OKR进度推荐今日任务，试试问我"今天做什么？"' }]);
                    }}
                  />
                </div>
              } 
              className="ai-assistant-card"
            >
              <div className="ai-assistant-body">
                {chatHistory.map((msg, index) => (
                  <div key={index} className={msg.type === 'ai' ? 'ai-message' : 'user-message'}>
                    {msg.content.split('\n').map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                ))}
              </div>
              <Divider style={{ margin: '12px 0' }} />
              <div style={{ display: 'flex', marginTop: 12 }}>
                <Input 
                  placeholder={'输入问题或输入"今天做什么？"'} 
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onPressEnter={handleSendMessage}
                  style={{ marginRight: 8 }}
                />
                <Button 
                  type="primary" 
                  icon={<SendOutlined />} 
                  onClick={handleSendMessage}
                >
                  发送
                </Button>
              </div>
              <div style={{ marginTop: 8, display: 'flex', justifyContent: 'center' }}>
                <Button type="link" onClick={() => setUserInput('今天做什么？')}>
                  今天做什么？
                </Button>
                <Button type="link" onClick={() => setUserInput('如何提高编程能力？')}>
                  学习方法建议
                </Button>
              </div>
            </Card>
            
            <Card 
              title={
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span>今日任务</span>
                    <Badge count={`已完成 ${completedTasksCount} / 总计 ${totalTasksCount}`} style={{ backgroundColor: '#1890ff', marginLeft: 8 }} />
                  </div>
                  <Button 
                    type="text" 
                    icon={taskCollapsed ? <PlusOutlined /> : <CloseOutlined />} 
                    onClick={() => setTaskCollapsed(!taskCollapsed)}
                  />
                </div>
              } 
              className="task-card"
              style={{ marginTop: 24 }}
            >
              {!taskCollapsed && (
                <div className="task-body">
                  <div style={{ marginBottom: 16 }}>
                    <Text strong>待完成 ({todayTasks.filter(t => !t.completed).length})</Text>
                  </div>
                  
                  {todayTasks.filter(task => !task.completed).map(task => (
                    <div key={task.id} className="task-item">
                      <Checkbox 
                        checked={task.completed}
                        onChange={() => handleTaskComplete(task.id)}
                      />
                      <div className={`task-item-text task-priority-${task.priority}`}>
                        {task.title}
                      </div>
                    </div>
                  ))}
                  
                  <Divider style={{ margin: '16px 0' }} />
                  
                  <div style={{ marginBottom: 16 }}>
                    <Text strong>已完成 ({todayTasks.filter(t => t.completed).length})</Text>
                  </div>
                  
                  {todayTasks.filter(task => task.completed).map(task => (
                    <div key={task.id} className="task-item">
                      <Checkbox 
                        checked={task.completed}
                        onChange={() => handleTaskComplete(task.id)}
                      />
                      <div className="task-item-text" style={{ textDecoration: 'line-through', color: '#999' }}>
                        {task.title}
                      </div>
                      <Badge count="已完成" style={{ backgroundColor: '#52c41a' }} />
                    </div>
                  ))}
                  
                  <div style={{ marginTop: 16 }}>
                    <Text type="secondary">
                      <InfoCircleOutlined /> 相关任务会自动更新OKR进度条
                    </Text>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </Content>
      
      <ProfileModal 
        visible={profileVisible} 
        onCancel={() => setProfileVisible(false)}
        userInfo={userInfo}
        setUserInfo={setUserInfo}
      />
      
      <CreateOKRModal
        visible={createOKRVisible}
        onCancel={() => setCreateOKRVisible(false)}
        onCreateOKR={(newOkr) => {
          setOkrList([...okrList, newOkr]);
          setCreateOKRVisible(false);
          message.success('成功创建新的OKR目标！');
        }}
      />
    </Layout>
  );
};

// 临时添加缺少的图标
const InfoCircleOutlined = () => <span>ℹ️</span>;

export default StudentDashboard;