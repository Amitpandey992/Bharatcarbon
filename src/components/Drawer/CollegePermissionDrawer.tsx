import {CloseOutlined, CheckOutlined} from '@ant-design/icons';
import {Drawer, Input, Select, Button} from 'antd';
import React, {useState} from 'react';

const {Option} = Select;

interface CollegePermissionDrawerProps {
  visible: boolean;
  onClose: () => void;
  onAssign: (departmentId: string, newTeacherId: string) => Promise<void>;
  currentTeacher: any;
  departmentList: any[];
  loading: boolean;
}

const CollegePermissionDrawer: React.FC<CollegePermissionDrawerProps> = ({
  visible,
  onClose,
  onAssign,
  currentTeacher,
  departmentList,
  loading
}) => {
  console.warn('currentTeacher', currentTeacher);
  console.warn('departmentList', departmentList);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const handleAssign = async () => {
    const selectTeacher = departmentList.find(
      (teacher) => teacher._id === selectedTeacher
    );
    if (selectedTeacher) {
      await onAssign(currentTeacher._id, selectTeacher);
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
          <span className="drawer-title">Change Head of Department</span>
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
              void handleAssign();
            }}
            disabled={!selectedTeacher}
            loading={loading}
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
          <label className="form-label">Current Head of Department</label>
          <Input
            value={
              currentTeacher?.firstName
                ? currentTeacher?.firstName + ' ' + currentTeacher?.lastName
                : currentTeacher?.classTeacherFirstName +
                  ' ' +
                  currentTeacher?.classTeacherLastName
            }
            disabled
            className="current-teacher-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Assign New Head of Department</label>
          <Select
            placeholder="Choose New Head of Department"
            className="teacher-select"
            value={selectedTeacher}
            onChange={setSelectedTeacher}
            size="large"
          >
            {departmentList.map((teacher): any => {
              if (teacher?.firstName || teacher?.classTeacherFirstName) {
                return (
                  <Option
                    key={teacher._id}
                    value={teacher._id}
                    disabled={teacher?._id === currentTeacher?._id}
                  >
                    {teacher.firstName
                      ? teacher.firstName + ' ' + teacher.lastName
                      : teacher?.classTeacherFirstName +
                        ' ' +
                        teacher?.classTeacherLastName}
                  </Option>
                );
              }

              return null;
            })}
          </Select>
        </div>
      </div>
    </Drawer>
  );
};

export default CollegePermissionDrawer;
