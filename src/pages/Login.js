import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, Select, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { setToken, setUserRole, setUserInfo } from '../utils/auth';

const { Option } = Select;

const Login = ({ setAuth, setRole }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 模拟登录API调用
  const handleLogin = async (values) => {
    setLoading(true);
    try {
      // 这里应该是实际的API调用
      // 模拟API响应
      setTimeout(() => {
        const { email, password, remember } = values;
        
        // 模拟成功登录
        const mockToken = 'mock-token-' + Date.now();
        const mockRole = 'student'; // 或 'teacher'
        const mockUserInfo = {
          id: 1,
          name: '张小明',
          email: email,
          grade: '大二',
          major: '计算机科学与技术'
        };
        
        // 保存认证信息
        setToken(mockToken);
        setUserRole(mockRole);
        setUserInfo(mockUserInfo);
        
        // 更新应用状态
        setAuth(true);
        setRole(mockRole);
        
        message.success('登录成功！');
        
        // 根据角色导航到相应的仪表板
        if (mockRole === 'student') {
          navigate('/student/dashboard');
        } else {
          navigate('/teacher/dashboard');
        }
      }, 1000);
    } catch (error) {
      message.error('登录失败，请检查您的凭据');
      console.error('登录错误:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">AIO</div>
        <h2 style={{ textAlign: 'center', marginBottom: 24 }}>登录您的账户</h2>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <Link to="/register">还没有账户？ 立即注册</Link>
        </div>
        
        <Form
          name="login_form"
          className="auth-form"
          initialValues={{ remember: true }}
          onFinish={handleLogin}
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: '请输入您的邮箱地址!' }]}
          >
            <Input 
              prefix={<UserOutlined />} 
              placeholder="请输入邮箱" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入您的密码!' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请输入密码"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>记住我</Checkbox>
            </Form.Item>
            <a style={{ float: 'right' }} href="#">忘记密码?</a>
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              size="large" 
              block 
              loading={loading}
            >
              登录
            </Button>
          </Form.Item>
        </Form>
        
        <div className="auth-footer">
          <Button type="link" onClick={() => navigate('/')}>← 返回首页</Button>
        </div>
      </div>
    </div>
  );
};

export default Login;