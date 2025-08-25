import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, Radio, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [userRole, setUserRole] = useState('student');
  const navigate = useNavigate();

  // 模拟注册API调用
  const handleRegister = async (values) => {
    setLoading(true);
    try {
      // 这里应该是实际的API调用
      // 模拟API响应
      setTimeout(() => {
        message.success('注册成功！请登录您的账户');
        navigate('/login');
      }, 1000);
    } catch (error) {
      message.error('注册失败，请稍后再试');
      console.error('注册错误:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">AIO</div>
        <h2 style={{ textAlign: 'center', marginBottom: 24 }}>创建新账户</h2>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <Link to="/login">已有账户？ 立即登录</Link>
        </div>
        
        <Form
          name="register_form"
          className="auth-form"
          initialValues={{ role: 'student', agree: true }}
          onFinish={handleRegister}
        >
          <Form.Item
            name="role"
            rules={[{ required: true, message: '请选择用户角色!' }]}
          >
            <Radio.Group 
              onChange={(e) => setUserRole(e.target.value)}
              style={{ width: '100%', display: 'flex', marginBottom: 16 }}
            >
              <Radio.Button 
                value="student" 
                style={{ 
                  flex: 1, 
                  textAlign: 'center',
                  height: '50px',
                  lineHeight: '50px'
                }}
              >
                <UserOutlined /> 学生
              </Radio.Button>
              <Radio.Button 
                value="teacher" 
                style={{ 
                  flex: 1, 
                  textAlign: 'center',
                  height: '50px',
                  lineHeight: '50px'
                }}
              >
                <UserOutlined /> 教师
              </Radio.Button>
            </Radio.Group>
          </Form.Item>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: '请输入您的邮箱地址!' },
              { type: 'email', message: '请输入有效的邮箱地址!' }
            ]}
          >
            <Input 
              prefix={<MailOutlined />} 
              placeholder="请输入邮箱" 
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: '请输入您的密码!' },
              { min: 6, message: '密码长度至少为6位!' }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请设置密码（至少6位）"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              { required: true, message: '请确认您的密码!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致!'));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请再次输入密码"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="agree"
            valuePropName="checked"
            rules={[
              {
                validator: (_, value) =>
                  value ? Promise.resolve() : Promise.reject(new Error('请阅读并同意用户协议和隐私政策')),
              },
            ]}
          >
            <Checkbox>
              我同意 <a href="#">用户协议</a> 和 <a href="#">隐私政策</a>
            </Checkbox>
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              size="large" 
              block 
              loading={loading}
            >
              创建账户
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

export default Register;