/* eslint-disable @typescript-eslint/prefer-nullish-coalescing */
/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  CloseOutlined,
  CheckOutlined,
  PlusOutlined,
  DeleteOutlined,
  LoadingOutlined
} from '@ant-design/icons';
import {Drawer, Input, Select, Button} from 'antd';
import React, {useState} from 'react';

import {useAuth} from '../../context/AuthContext';
import {useMessageContext} from '../../context/MessageContext';
import {SchoolManagement} from '../../services/schoolManagement.service';
import {CreateClassStructureRequest} from '../../shared/types';

const {Option} = Select;

interface ClassStructureDrawerProps {
  visible: boolean;
  onClose: () => void;
  onAssign: (newSection: string) => void;
  newSection?: Array<{id: string; section: string}>;
  onStructureCreated: () => void;
  selectedYear: string;
}

const ClassStructureDrawer: React.FC<ClassStructureDrawerProps> = ({
  visible,
  onClose,
  // onAssign,
  newSection = [
    {id: '1', section: 'A'},
    {id: '2', section: 'B'},
    {id: '3', section: 'C'},
    {id: '4', section: 'D'}
  ],
  onStructureCreated,
  selectedYear
}) => {
  // states
  const [addButtonVisible, setAddButtonVisible] = useState(true);

  const [classFrom, setClassFrom] = useState<number | null>(null);

  const [classTo, setClassTo] = useState<number | null>(null);

  const [classRange, setClassRange] = useState<
    Array<{from: number; to: number; sections: Array<{name: string}>}>
  >([]);

  const [selectSection, setSelectSection] = useState<string[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const {user} = useAuth();

  const messageApi = useMessageContext();

  // functions
  const createClassStructure = async () => {
    setIsLoading(true);
    if (classRange.length === 0) return;

    const data: CreateClassStructureRequest[] = classRange.flatMap((range) => {
      const classes = [];
      for (let classNum = range.from; classNum <= range.to; classNum++) {
        for (const section of range.sections) {
          classes.push({
            class: classNum,
            section: section.name,
            classTeacherFirstName: '',
            classTeacherLastName: '',
            classTeacherEmail: '',
            classTeacherMobileNumber: '',
            studentManagement: true,
            studentOverview: true,
            schoolId: user._id,
            year: selectedYear
          });
        }
      }

      return classes;
    });

    try {
      await SchoolManagement.createClassStructure(data);

      setClassFrom(null);
      setClassTo(null);
      setSelectSection([]);
      setClassRange([]);
      onStructureCreated();
      await messageApi.open({
        type: 'success',
        content: 'Class structure created'
      });
      setIsLoading(false);
      onClose();
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      await messageApi.open({
        type: 'error',
        content: 'Failed to create class structure, Please try again'
      });
    }
  };

  function onSectionChange(value: string[]) {
    setSelectSection(value);
  }

  const handleAssign = async () => {
    if (classFrom === null || classFrom <= 0 || classFrom > 12) {
      await messageApi.open({
        type: 'error',
        content: 'Start value must be between 1 and 12'
      });

      return;
    }

    if (classTo === null || classTo < classFrom) {
      await messageApi.open({
        type: 'error',
        content: 'End value must be greater than or equal to start value'
      });

      return;
    }
    if (classTo === null || classTo > 12) {
      await messageApi.open({
        type: 'error',
        content: 'End value must be between 1 and 12'
      });

      return;
    }
    if (classFrom !== null && classTo !== null && selectSection.length > 0) {
      setClassRange((prev) => {
        // Helper to check if two sets of section names are the same (order-independent)
        const sectionsMatch = (
          sections1: Array<{name: string}>,
          sections2: string[]
        ): boolean => {
          if (sections1.length !== sections2.length) {
            return false;
          }
          const names1 = sections1.map((s) => s.name).sort();
          const names2 = [...sections2].sort();

          return JSON.stringify(names1) === JSON.stringify(names2);
        };

        const filteredValue = prev.filter(
          (e) =>
            // Keep the range if it's NOT a duplicate of the current input
            !(
              e.from === classFrom &&
              e.to === classTo &&
              sectionsMatch(e.sections, selectSection)
            )
        );

        return [
          ...filteredValue,
          {
            from: classFrom,
            to: classTo,
            sections: selectSection.map((section) => ({name: section}))
          }
        ];
      });
      setClassFrom(null);
      setClassTo(null);
      setSelectSection([]);
    }
  };

  const RemoveClassFromClassRange = (index: number) => {
    setClassRange((prev) => {
      const filteredValue = prev.filter((_, i) => i !== index);

      return filteredValue;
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
          <span className="drawer-title">Create Class Structure</span>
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
            onClick={createClassStructure}
            disabled={classRange.length <= 0 || isLoading}
            style={{backgroundColor: '#435B37'}}
          >
            {isLoading ? 'Assigning' : 'Assign'}
            {isLoading ? (
              <LoadingOutlined style={{marginLeft: 6}} />
            ) : (
              <CheckOutlined style={{marginLeft: 6}} />
            )}
          </Button>
        </div>
      }
    >
      <div className="drawer-content">
        <div className="form-group">
          <label className="form-label">Select a class range:</label>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              width: '100%' // allow full width
            }}
          >
            <Input
              value={classFrom === null ? '' : classFrom}
              onChange={(e) => {
                setClassFrom(
                  e.target.value === '' ? null : Number(e.target.value)
                );
              }}
              className="current-teacher-input"
            />
            <span style={{color: 'black'}}>-</span>
            <Input
              value={classTo === null ? '' : classTo}
              onChange={(e) => {
                setClassTo(
                  e.target.value === '' ? null : Number(e.target.value)
                );
              }}
              className="current-teacher-input"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">
            Select the number of sections these classes have:
          </label>
          <Select
            mode="multiple"
            placeholder="Choose Number Of Sections"
            className="teacher-select"
            value={selectSection}
            onChange={onSectionChange}
            size="large"
          >
            {newSection.map((section: {id: string; section: string}) => (
              <Option key={section.id} value={section.section}>
                {section.section}
              </Option>
            ))}
          </Select>
          {addButtonVisible && (
            <Button
              icon={<PlusOutlined />}
              onClick={handleAssign}
              style={{
                backgroundColor: '#435B37',
                marginTop: '15px',
                color: 'var(--Neutrals-100, #F3F4F8)'
              }}
            >
              Add
            </Button>
          )}
        </div>
        {classRange.map((range, index) => (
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
              <div>
                Classes {range.from} - {range.to}
              </div>
              <div>
                Sections:{' '}
                {range.sections.map((section) => section.name).join(',')}
              </div>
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
                  RemoveClassFromClassRange(index);
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Drawer>
  );
};

export default ClassStructureDrawer;
