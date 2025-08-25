import React, { useState } from 'react';
import { Modal, Tabs, Form, Input, Button, Select, message } from 'antd';
import { updateUserInfo } from '../../utils/auth';

const { TabPane } = Tabs;
const { Option } = Select;

const ProfileModal = ({ visible, onCancel, userInfo, setUserInfo }) => {
  const [activeTab, setActiveTab] = useState('basic');
  const [basicForm] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleBasicInfoSubmit = (values) => {
    setLoading(true);
    
    // 模拟API调用
    setTimeout(() => {
      // 更新本地存储的用户信息
      updateUserInfo(values);
      
      // 更新组件状态
      setUserInfo({
        ...userInfo,
        ...values
      });
      
      message.success('基本信息更新成功！');
      setLoading(false);
    }, 1000);
  };

  const handlePasswordSubmit = (values) => {
    setLoading(true);
    
    // 模拟API调用
    setTimeout(() => {
      message.success('密码修改成功！');
      passwordForm.resetFields();
      setLoading(false);
    }, 1000);
  };

  return (
    <Modal
      title="个人中心"
      open={visible}
      onCancel={onCancel}
      footer={null}
      className="profile-modal"
      destroyOnClose
    >
      <Tabs 
        activeKey={activeTab} 
        onChange={setActiveTab}
        className="profile-tabs"
      >
        <TabPane tab="基本信息" key="basic">
          <Form
            form={basicForm}
            layout="vertical"
            initialValues={{
              name: userInfo.name || '',
              email: userInfo.email || '',
              grade: userInfo.grade || '',
              major: userInfo.major || ''
            }}
            onFinish={handleBasicInfoSubmit}
          >
            <Form.Item
              label="姓名"
              name="name"
              rules={[{ required: true, message: '请输入您的姓名!' }]}
            >
              <Input placeholder="请输入姓名" />
            </Form.Item>
            
            <Form.Item
              label="邮箱"
              name="email"
            >
              <Input disabled />
            </Form.Item>
            
            <Form.Item
              label="年级"
              name="grade"
            >
              <Select placeholder="请选择年级">
                <Option value="大一">大一</Option>
                <Option value="大二">大二</Option>
                <Option value="大三">大三</Option>
                <Option value="大四">大四</Option>
                <Option value="研一">研一</Option>
                <Option value="研二">研二</Option>
                <Option value="研三">研三</Option>
                <Option value="博士">博士</Option>
              </Select>
            </Form.Item>
            
            <Form.Item
              label="专业"
              name="major"
            >
              <Select placeholder="请选择专业">
                <Option value="计算机科学与技术">计算机科学与技术</Option>
                <Option value="软件工程">软件工程</Option>
                <Option value="人工智能">人工智能</Option>
                <Option value="数据科学与大数据技术">数据科学与大数据技术</Option>
                <Option value="网络工程">网络工程</Option>
                <Option value="信息安全">信息安全</Option>
                <Option value="电子信息工程">电子信息工程</Option>
                <Option value="通信工程">通信工程</Option>
                <Option value="其他">其他</Option>
              </Select>
            </Form.Item>
            
            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                block 
                loading={loading && activeTab === 'basic'}
              >
                保存基本信息
              </Button>
            </Form.Item>
          </Form>
        </TabPane>
        
        <TabPane tab="修改密码" key="password">
          <Form
            form={passwordForm}
            layout="vertical"
            onFinish={handlePasswordSubmit}
          >
            <Form.Item
              label="原密码"
              name="oldPassword"
              rules={[{ required: true, message: '请输入原密码!' }]}
            >
              <Input.Password placeholder="请输入原密码" />
            </Form.Item>
            
            <Form.Item
              label="新密码"
              name="newPassword"
              rules={[
                { required: true, message: '请输入新密码!' },
                { min: 6, message: '密码长度至少为6位!' }
              ]}
            >
              <Input.Password placeholder="请输入新密码（至少6位）" />
            </Form.Item>
            
            <Form.Item
              label="确认新密码"
              name="confirmPassword"
              dependencies={['newPassword']}
              rules={[
                { required: true, message: '请确认新密码!' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('newPassword') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('两次输入的密码不一致!'));
                  },
                }),
              ]}
            >
              <Input.Password placeholder="请再次输入新密码" />
            </Form.Item>
            
            <div style={{ 
              padding: '12px', 
              backgroundColor: '#fffbe6', 
              borderRadius: '4px', 
              marginBottom: '16px',
              border: '1px solid #ffe58f'
            }}>
              <span style={{ color: '#faad14', marginRight: '8px' }}>⚠</span>
              密码长度至少为6位，建议包含字母、数字和特殊字符
            </div>
            
            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                block 
                loading={loading && activeTab === 'password'}
              >
                修改密码
              </Button>
            </Form.Item>
          </Form>
        </TabPane>
      </Tabs>
    </Modal>
  );
};

export default ProfileModal;