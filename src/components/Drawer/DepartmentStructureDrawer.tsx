/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  CloseOutlined,
  CheckOutlined,
  PlusOutlined,
  DeleteOutlined,
  LoadingOutlined
} from '@ant-design/icons';
import {Drawer, Input, Button, Form} from 'antd';
import {useForm} from 'antd/es/form/Form';
import React, {useState} from 'react';

import {ValidationRules} from '../../constants/Constants';
import {useAuth} from '../../context/AuthContext';

interface DepartmentStructureDrawerProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (values: any) => void;
  form: any;
  AddDepartments: string[];
  setAddDepartments: any;
  loading: boolean;
}

const DepartmentStructureDrawer: React.FC<DepartmentStructureDrawerProps> = ({
  visible,
  onClose,
  onSubmit,
  form,
  AddDepartments,
  setAddDepartments,
  loading
  // onStructureCreated
}) => {
  // states
  const [isFormChanged, setIsFormChanged] = useState<boolean>(false);

  // functions
  // const createClassStructure = async () => {
  //   setIsLoading(true);
  //   if (classRange.length === 0) return;
  //   // if(classFrom)

  //   const data: CreateClassStructureRequest = {
  //     classRange,
  //     schoolId: user._id
  //   };

  //   try {
  //     await SchoolManagement.createClassStructure(data);

  //     setIsLoading(false);
  //     await messageApi.open({
  //       type: 'success',
  //       content: 'Class structure created'
  //     });
  //     setClassFrom(null);
  //     setClassTo(null);
  //     setSelectSection([]);
  //     setClassRange([]);

  //     onStructureCreated();
  //     onClose();
  //   } catch (error) {
  //     console.error(error);
  //     setIsLoading(false);
  //     await messageApi.open({
  //       type: 'error',
  //       content: 'Failed to create class structure, Please try again'
  //     });
  //   }
  // };

  const handleAddDepartment = () => {
    if (form.getFieldValue('name')) {
      setAddDepartments((prev: string[]) => [
        ...prev,
        form.getFieldValue('name')
      ]);
      form.resetFields();
    }
  };

  const RemoveDepartmentFromState = (index: number) => {
    setAddDepartments((prev: string[]) => {
      const newArray = [...prev];
      newArray.splice(index, 1);

      return newArray;
    });
  };

  const handleCancel = () => {
    onClose();
  };

  // useEffects
  return (
    <Drawer
      title={
        <div className="drawer-header">
          <div className="step-indicator" style={{backgroundColor: '#024064'}}>
            <span className="step-number">01</span>
          </div>
          <span className="drawer-title">Create Department Structure</span>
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
            Create
          </Button>
        </div>
      }
    >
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
            name={'name'}
            label="Department Name"
            // rules={[ValidationRules?.requiredSelect('Department Name')]}
          >
            <Input
              type="text"
              className="current-teacher-input"
              placeholder="Department Name"
            />
          </Form.Item>
          <Button
            icon={<PlusOutlined />}
            onClick={handleAddDepartment}
            style={{
              backgroundColor: '#435B37',
              marginTop: '5px',
              marginBottom: '15px',
              color: 'var(--Neutrals-100, #F3F4F8)'
            }}
          >
            Add
          </Button>
          {AddDepartments.map((department, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                borderRadius: '8px',
                border: '1px solid var(--Neutrals-200, #D2D4DA)',
                background: 'var(--Neutrals-100, #F3F4F8)',
                padding: '5px',
                marginBottom: '8px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '10px'
                }}
              >
                <div> {department}</div>
              </div>
              <div>
                <DeleteOutlined
                  style={{
                    color: '#DA1E28',
                    width: '24px',
                    height: '24px',
                    flexShrink: 0,
                    cursor: 'pointer'
                  }}
                  onClick={() => {
                    RemoveDepartmentFromState(index);
                  }}
                />
              </div>
            </div>
          ))}
        </Form>
      </div>
    </Drawer>
  );
};

export default DepartmentStructureDrawer;
