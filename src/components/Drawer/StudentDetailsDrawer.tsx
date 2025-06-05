import {CheckOutlined, CloseOutlined} from '@ant-design/icons';
import {Drawer, Button, Form, Input} from 'antd';
import React, {useState} from 'react';

import {ValidationRules} from '../../constants/Constants';

interface StudentDetailsDrawerProps {
  visible: boolean;
  onClose: () => void;
  studentInfo?: {
    name: string;
    id: string;
    totalEmissions: string;
    totalChallengesTaken: string;
    rewardPointsEarned: string;
    familyMembers: {
      numberOfMembers: string;
      father: string;
      mother: string;
      sister: string;
    };
  };
  form: any;
  onSubmit: (values: any) => void;
  loading: boolean;
  currentEditingStudent: any;
}

const StudentDetailsDrawer: React.FC<StudentDetailsDrawerProps> = ({
  visible,
  onClose,
  form,
  onSubmit,
  loading,
  currentEditingStudent
}) => {
  const [isFormChanged, setIsFormChanged] = useState<boolean>(false);
  const handleCancel = () => {
    setIsFormChanged(false);
    onClose();
  };

  return (
    <Drawer
      title={
        <div className="drawer-header">
          <div className="step-indicator">
            <span className="step-number">01</span>
          </div>
          <span className="drawer-title">
            {currentEditingStudent ? 'Update' : 'Create'} Stuedent
          </span>
        </div>
      }
      placement="right"
      onClose={handleCancel}
      open={visible}
      width={560}
      className="change-class-teacher-drawer"
      closable={false}
      footer={
        <div
          className="drawer-footer"
          style={{display: 'flex', justifyContent: 'space-between'}}
        >
          {' '}
          <Button
            className="cancel-button"
            onClick={handleCancel}
            style={{backgroundColor: '#E6ECF0'}}
            disabled={loading}
          >
            Cancel <CloseOutlined style={{marginLeft: 6}} />
          </Button>
          <Button
            type="primary"
            className="assign-button"
            onClick={() => {
              form.submit();
            }}
            disabled={loading || !isFormChanged}
            loading={loading}
            style={{backgroundColor: '#435B37'}}
          >
            {currentEditingStudent ? 'Update' : 'Create'}
            <CheckOutlined style={{marginLeft: 6}} />
          </Button>
        </div>
      }
    >
      <div className="form-group">
        <label
          style={{
            color: '#000',
            fontSize: '16px',
            fontStyle: 'normal',
            fontWeight: '700',
            lineHeight: '120%'
          }}
        >
          {currentEditingStudent ? 'Update' : 'Create'} Stuedent
        </label>
      </div>
      <div className="drawer-content">
        <Form
          layout="vertical"
          form={form}
          onFinish={onSubmit}
          onValuesChange={() => {
            setIsFormChanged(true);
          }}
        >
          <Form.Item
            name={'firstName'}
            label="First Name"
            rules={[ValidationRules?.requiredSelect('First Name')]}
          >
            <Input
              type="text"
              className="current-teacher-input"
              placeholder="Student First Name"
            />
          </Form.Item>
          <Form.Item
            name={'lastName'}
            label="Last Name"
            rules={[ValidationRules?.requiredSelect('Last Name')]}
          >
            <Input
              type="text"
              className="current-teacher-input"
              placeholder="Student Last Name"
            />
          </Form.Item>
          <Form.Item
            name={'email'}
            label="Official Email Id"
            rules={ValidationRules.email}
            normalize={(value) => value?.trim()}
          >
            <Input
              type="email"
              className="current-teacher-input"
              placeholder="student@example.com"
              maxLength={100}
            />
          </Form.Item>
          <Form.Item
            name={'mobileNumber'}
            label="Mobile Number"
            rules={ValidationRules.mobileNumber}
          >
            <Input
              type="tel"
              className="current-teacher-input"
              placeholder="Student Mobile Number"
              maxLength={10}
              onKeyPress={(e) => {
                if (!/[0-9]/.test(e.key)) {
                  e.preventDefault();
                }
              }}
            />
          </Form.Item>
        </Form>
      </div>
    </Drawer>
  );
};

export default StudentDetailsDrawer;
