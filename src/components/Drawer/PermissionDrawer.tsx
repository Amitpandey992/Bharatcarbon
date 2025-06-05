import {CloseOutlined, CheckOutlined} from '@ant-design/icons';
import {Drawer, Input, Select, Button} from 'antd';
import React, {useState} from 'react';

const {Option} = Select;

interface Teacher {
  id: string;
  name: string;
}

interface PermissionDrawerProps {
  visible: boolean;
  onClose: () => void;
  onAssign: (newTeacher: string) => void;
  currentTeacher?: string;
  teachers?: Teacher[];
}

const PermissionDrawer: React.FC<PermissionDrawerProps> = ({
  visible,
  onClose,
  onAssign,
  currentTeacher = 'Riya Maithu',
  teachers = [
    {id: '1', name: 'John Smith'},
    {id: '2', name: 'Sarah Johnson'},
    {id: '3', name: 'Michael Brown'},
    {id: '4', name: 'Emily Davis'},
    {id: '5', name: 'David Wilson'}
  ]
}) => {
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const handleAssign = () => {
    if (selectedTeacher) {
      onAssign(selectedTeacher);
      setSelectedTeacher(null);
      onClose();
    }
  };

  const handleCancel = () => {
    setSelectedTeacher(null);
    onClose();
  };

  return (
    <Drawer
      title={
        <div className="drawer-header">
          <div className="step-indicator">
            <span className="step-number">01</span>
          </div>
          <span className="drawer-title">Change Class Teacher</span>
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
            onClick={handleAssign}
            disabled={!selectedTeacher}
            style={{backgroundColor: '#435B37'}}
          >
            Assign
            <CheckOutlined style={{marginLeft: 6}} />
          </Button>
        </div>
      }
    >
      <div className="drawer-content">
        <div className="form-group">
          <label className="form-label">Current Class Teacher</label>
          <Input
            value={currentTeacher}
            disabled
            className="current-teacher-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Assign New Class Teacher</label>
          <Select
            placeholder="Choose New Class Teacher"
            className="teacher-select"
            value={selectedTeacher}
            onChange={setSelectedTeacher}
            size="large"
          >
            {teachers.map((teacher) => (
              <Option key={teacher.id} value={teacher.name}>
                {teacher.name}
              </Option>
            ))}
          </Select>
        </div>
      </div>
    </Drawer>
  );
};

export default PermissionDrawer;
