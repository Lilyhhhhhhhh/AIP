import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Avatar, Dropdown, Card, Table, Select, Input, Badge, Typography, Statistic, Row, Col } from 'antd';
import { UserOutlined, LogoutOutlined, SearchOutlined, TeamOutlined, TrophyOutlined, BarChartOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { getUserInfo, clearUserData } from '../../utils/auth';

const { Header, Content } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState({});
  const [searchText, setSearchText] = useState('');
  const [gradeFilter, setGradeFilter] = useState('全部年级');
  const [classFilter, setClassFilter] = useState('全部班级');
  const [progressFilter, setProgressFilter] = useState('全部进度');
  
  // 模拟学生数据
  const [students, setStudents] = useState([
    {
      id: 1,
      name: '张小明',
      grade: '大二',
      class: '班级A',
      major: '计算机科学与技术',
      progress: 65,
      status: 'normal',
      lastActive: '2024-08-24'
    },
    {
      id: 2,
      name: '李小红',
      grade: '大二',
      class: '班级A',
      major: '软件工程',
      progress: 85,
      status: 'excellent',
      lastActive: '2024-08-24'
    },
    {
      id: 3,
      name: '王小华',
      grade: '大一',
      class: '班级B',
      major: '人工智能',
      progress: 45,
      status: 'warning',
      lastActive: '2024-08-23'
    },
    {
      id: 4,
      name: '赵小刚',
      grade: '大四',
      class: '班级B',
      major: '数据科学与大数据技术',
      progress: 92,
      status: 'excellent',
      lastActive: '2024-08-24'
    },
    {
      id: 5,
      name: '陈小雨',
      grade: '研一',
      class: '班级C',
      major: '计算机科学与技术',
      progress: 78,
      status: 'normal',
      lastActive: '2024-08-24'
    }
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

  const userMenu = (
    <Menu>
      <Menu.Item key="logout" onClick={handleLogout}>
        <LogoutOutlined /> 退出登录
      </Menu.Item>
    </Menu>
  );

  // 过滤学生数据
  const filteredStudents = students.filter(student => {
    const matchesSearch = searchText === '' || 
      student.name.toLowerCase().includes(searchText.toLowerCase()) ||
      student.major.toLowerCase().includes(searchText.toLowerCase());
    
    const matchesGrade = gradeFilter === '全部年级' || student.grade === gradeFilter;
    const matchesClass = classFilter === '全部班级' || student.class === classFilter;
    
    let matchesProgress = true;
    if (progressFilter === '优秀') {
      matchesProgress = student.progress >= 80;
    } else if (progressFilter === '良好') {
      matchesProgress = student.progress >= 60 && student.progress < 80;
    } else if (progressFilter === '一般') {
      matchesProgress = student.progress >= 40 && student.progress < 60;
    } else if (progressFilter === '需要关注') {
      matchesProgress = student.progress < 40;
    }
    
    return matchesSearch && matchesGrade && matchesClass && matchesProgress;
  });

  // 计算统计数据
  const totalStudents = students.length;
  const excellentStudents = students.filter(s => s.progress >= 80).length;
  const averageProgress = Math.round(students.reduce((sum, s) => sum + s.progress, 0) / totalStudents);

  // 表格列定义
  const columns = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Avatar icon={<UserOutlined />} style={{ marginRight: 8 }} />
          {text}
        </div>
      ),
    },
    {
      title: '年级',
      dataIndex: 'grade',
      key: 'grade',
    },
    {
      title: '班级',
      dataIndex: 'class',
      key: 'class',
    },
    {
      title: '专业',
      dataIndex: 'major',
      key: 'major',
    },
    {
      title: 'OKR进度',
      dataIndex: 'progress',
      key: 'progress',
      render: (progress, record) => {
        let color = '';
        let status = '';
        
        if (progress >= 80) {
          color = '#52c41a';
          status = '优秀';
        } else if (progress >= 60) {
          color = '#1890ff';
          status = '良好';
        } else if (progress >= 40) {
          color = '#faad14';
          status = '一般';
        } else {
          color = '#ff4d4f';
          status = '需要关注';
        }
        
        return (
          <div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ 
                width: '100px', 
                height: '8px', 
                backgroundColor: '#f0f0f0', 
                borderRadius: '4px',
                marginRight: '8px'
              }}>
                <div style={{ 
                  width: `${progress}%`, 
                  height: '100%', 
                  backgroundColor: color, 
                  borderRadius: '4px' 
                }} />
              </div>
              <span>{progress}%</span>
            </div>
          </div>
        );
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = '';
        let text = '';
        
        if (status === 'excellent') {
          color = '#52c41a';
          text = '优秀';
        } else if (status === 'normal') {
          color = '#1890ff';
          text = '良好';
        } else if (status === 'warning') {
          color = '#faad14';
          text = '一般';
        } else {
          color = '#ff4d4f';
          text = '需要关注';
        }
        
        return <Badge color={color} text={text} />;
      },
    },
    {
      title: '最后活跃',
      dataIndex: 'lastActive',
      key: 'lastActive',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button 
          type="link" 
          icon={<EyeOutlined />}
          onClick={() => message.info(`查看学生 ${record.name} 的详情`)}
        >
          查看详情
        </Button>
      ),
    },
  ];

  return (
    <Layout className="app-container">
      <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Title level={4} style={{ margin: 0, marginRight: 16 }}>AIO</Title>
          <Text>学生管理</Text>
        </div>
        <Dropdown overlay={userMenu} placement="bottomRight">
          <Button type="text" icon={<UserOutlined />}>
            {userInfo.name || '王老师'} <span style={{ fontSize: 12 }}>▼</span>
          </Button>
        </Dropdown>
      </Header>
      
      <Content className="teacher-dashboard">
        <Row gutter={24} style={{ marginBottom: 24 }}>
          <Col span={8}>
            <Card className="stats-card">
              <div className="stats-icon">
                <TeamOutlined style={{ color: '#1890ff' }} />
              </div>
              <Statistic title="总学生数" value={totalStudents} />
            </Card>
          </Col>
          <Col span={8}>
            <Card className="stats-card">
              <div className="stats-icon">
                <TrophyOutlined style={{ color: '#52c41a' }} />
              </div>
              <Statistic title="优秀学生" value={excellentStudents} />
            </Card>
          </Col>
          <Col span={8}>
            <Card className="stats-card">
              <div className="stats-icon">
                <BarChartOutlined style={{ color: '#faad14' }} />
              </div>
              <Statistic title="平均OKR进度" value={`${averageProgress}%`} />
            </Card>
          </Col>
        </Row>
        
        <Card className="filter-row">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
            <Select 
              style={{ width: 150 }} 
              value={gradeFilter}
              onChange={setGradeFilter}
            >
              <Option value="全部年级">全部年级</Option>
              <Option value="大一">大一</Option>
              <Option value="大二">大二</Option>
              <Option value="大三">大三</Option>
              <Option value="大四">大四</Option>
              <Option value="研一">研一</Option>
            </Select>
            
            <Select 
              style={{ width: 150 }} 
              value={classFilter}
              onChange={setClassFilter}
            >
              <Option value="全部班级">全部班级</Option>
              <Option value="班级A">班级A</Option>
              <Option value="班级B">班级B</Option>
              <Option value="班级C">班级C</Option>
            </Select>
            
            <Select 
              style={{ width: 150 }} 
              value={progressFilter}
              onChange={setProgressFilter}
            >
              <Option value="全部进度">全部进度</Option>
              <Option value="优秀">优秀</Option>
              <Option value="良好">良好</Option>
              <Option value="一般">一般</Option>
              <Option value="需要关注">需要关注</Option>
            </Select>
            
            <Input
              placeholder="搜索学生姓名、专业、年级或班级..."
              prefix={<SearchOutlined />}
              style={{ width: 300 }}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </Card>
        
        <Card 
          title={
            <div>
              <span>学生列表</span>
              <span style={{ fontSize: '14px', color: '#888', marginLeft: '8px' }}>
                找到 {filteredStudents.length} 名学生
              </span>
            </div>
          } 
          className="student-list-card"
        >
          <Table 
            dataSource={filteredStudents} 
            columns={columns} 
            rowKey="id"
            pagination={{ pageSize: 10 }}
          />
        </Card>
      </Content>
    </Layout>
  );
};

// 临时添加缺少的组件
const message = {
  info: (content) => console.log(content)
};

export default TeacherDashboard;