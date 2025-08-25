import React, { useState } from 'react';
import { Modal, Form, Input, Button, message } from 'antd';
import { BulbOutlined } from '@ant-design/icons';

const CreateOKRModal = ({ visible, onCancel, onCreateOKR }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (values) => {
    setLoading(true);
    
    // 创建新的OKR对象
    const newOkr = {
      id: Date.now(), // 使用时间戳作为临时ID
      title: values.objective,
      createdAt: new Date().toISOString().split('T')[0],
      keyResults: []
    };
    
    // 添加关键结果
    if (values.keyResult1) {
      newOkr.keyResults.push({
        id: Date.now() + 1,
        title: values.keyResult1,
        current: 0,
        target: 100,
        progress: 0
      });
    }
    
    if (values.keyResult2) {
      newOkr.keyResults.push({
        id: Date.now() + 2,
        title: values.keyResult2,
        current: 0,
        target: 100,
        progress: 0
      });
    }
    
    if (values.keyResult3) {
      newOkr.keyResults.push({
        id: Date.now() + 3,
        title: values.keyResult3,
        current: 0,
        target: 100,
        progress: 0
      });
    }
    
    // 模拟API调用
    setTimeout(() => {
      onCreateOKR(newOkr);
      form.resetFields();
      setLoading(false);
    }, 1000);
  };

  return (
    <Modal
      title="创建新的OKR目标"
      open={visible}
      onCancel={onCancel}
      footer={null}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Form.Item
          label={<span>目标 (Objective) <span style={{ color: '#ff4d4f' }}>*</span></span>}
          name="objective"
          rules={[{ required: true, message: '请输入您的目标!' }]}
        >
          <Input placeholder="例如：提高编程能力" />
        </Form.Item>
        
        <Form.Item
          label={<span>关键结果 (Key Results) - 最多3个</span>}
          style={{ marginBottom: 0 }}
        >
          <Form.Item
            name="keyResult1"
            rules={[{ required: true, message: '请至少输入一个关键结果!' }]}
          >
            <Input placeholder="关键结果1（必填）" />
          </Form.Item>
          
          <Form.Item
            name="keyResult2"
          >
            <Input placeholder="关键结果2（可选）" />
          </Form.Item>
          
          <Form.Item
            name="keyResult3"
          >
            <Input placeholder="关键结果3（可选）" />
          </Form.Item>
        </Form.Item>
        
        <div style={{ 
          padding: '16px', 
          backgroundColor: '#f0f5ff', 
          borderRadius: '4px', 
          marginBottom: '16px',
          border: '1px solid #d6e4ff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <BulbOutlined style={{ color: '#1890ff', marginRight: '8px' }} />
            <span style={{ fontWeight: 'bold' }}>创建提示:</span>
          </div>
          <ul style={{ paddingLeft: '20px', margin: 0 }}>
            <li>目标应该简明清晰，有挑战性且可实现</li>
            <li>关键结果应该是可衡量的，可量化</li>
            <li>建议设置1个大目标和最多3个关键结果</li>
          </ul>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
          <Button onClick={onCancel}>
            取消
          </Button>
          <Button 
            type="primary" 
            htmlType="submit" 
            loading={loading}
          >
            创建目标
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default CreateOKRModal;