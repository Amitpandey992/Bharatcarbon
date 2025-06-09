/* eslint-disable no-console */
import {
  Typography,
  Card,
  Button,
  Table,
  Switch,
  Row,
  Col,
  DatePicker,
  Divider,
  message
} from 'antd';
import dayjs from 'dayjs';
import React, {useEffect, useState} from 'react';

import CollegePermissionDrawer from '../../components/Drawer/CollegePermissionDrawer';
import {useAuth} from '../../context/AuthContext';
import {SchoolManagement} from '../../services/schoolManagement.service';

import {ReactComponent as Edit} from './../../assets/icons/Edit_Pencil_02.svg';

const {Title} = Typography;

// Define interface for teacher data
export interface ClassDetails {
  _id: string;
  class: number;
  section: string;
  classTeacherFirstName: string;
  classTeacherLastName: string;
  classTeacherEmail: string;
  classTeacherMobileNumber: string;
  studentManagement: boolean;
  studentOverview: boolean;
  year: string;
  schoolId: string;
  instituteId: string;
  __v: number;
}

const getCurrentAcademicYear = (): string => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth(); // 0-based (0 = January, 11 = December)

  // Academic year typically starts in April (month 3) or July (month 6)
  // Adjust this logic based on your academic year start month
  if (currentMonth >= 3) {
    // April onwards
    return `${currentYear} - ${(currentYear + 1).toString().slice(-2)}`;
  } else {
    return `${currentYear - 1} - ${currentYear.toString().slice(-2)}`;
  }
};

const Permission: React.FC = () => {
  // State for drawer visibility and current teacher
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [tableData, setTableData] = useState<ClassDetails[]>([]);
  const [selectedYear, setSelectedYear] = useState<string>(
    getCurrentAcademicYear()
  );
  const [currentReassignTeacher, setCurrentReassignTeacher] =
    useState<ClassDetails | null>(null);
  const {user} = useAuth();

  // Handler for edit button click
  const handleEditClick = (record: ClassDetails) => {
    setCurrentReassignTeacher(record);
    setDrawerOpen(true);
    // Optionally set current teacher here if needed
  };

  // Handler for closing the drawer
  const onDrawerClose = () => {
    setDrawerOpen(false);
  };

  // const [selectedTeacher, setSelectedTeacher] = useState<string>('');
  const handleAssign = async (departmentId: string, teacher: any) => {
    setIsLoading(true);
    try {
      await SchoolManagement.updateTeachersDetail(departmentId, {
        schoolId: teacher.schoolId,
        class: teacher.class,
        section: teacher.section,
        year: teacher.year,
        classTeacherFirstName: teacher.classTeacherFirstName,
        classTeacherLastName: teacher.classTeacherLastName,
        classTeacherEmail: teacher.classTeacherEmail,
        classTeacherMobileNumber: teacher.classTeacherMobileNumber
      });
      void fetchClasses();
    } catch (error) {
      console.warn('Error assigning new teacher:', error);
    }

    // Handle the assignment logic here
  };

  const handlePremissionChange = async (record: ClassDetails) => {
    console.log('Permission changed for teacher:', record);
    setIsLoading(true);
    try {
      const response = await SchoolManagement.updateTeachersDetail(
        record?._id,
        record
      );
      console.warn('response', response);
      await message.success('Teacher permission updated successfully');
    } catch (error) {
      console.warn('Error updating teacher permission:', error);
      await message.error('Failed to update teacher permission');
    } finally {
      setIsLoading(false);
    }
    // Handle the permission change logic here
  };

  // Define table columns
  const columns = [
    {
      title: 'Class & Section',
      dataIndex: 'class',
      key: 'class',
      render: (text: string, record: ClassDetails) => (
        <div className="custom-cell">
          {text}- {record?.section}
        </div>
      )
    },
    {
      title: 'Teacher Name',
      dataIndex: 'classTeacherFirstName',
      key: 'classTeacherFirstName',
      render: (text: string, record: ClassDetails) => (
        <div>
          {text} {record?.classTeacherLastName}
        </div>
      )
    },
    {
      title: 'Email Id',
      dataIndex: 'classTeacherEmail',
      key: 'classTeacherEmail'
    },
    {
      title: 'Student Management',
      dataIndex: 'studentManagement',
      key: 'studentManagement',
      align: 'center' as const,
      render: (text: boolean, record: ClassDetails) => {
        if (record?.classTeacherEmail) {
          return (
            <Switch
              checked={text}
              size="small"
              className="custom-switch"
              onChange={(checked) => {
                console.warn('checked', checked);
                let matchRecord = {...record};
                const newData = tableData.map((item) => {
                  if (item._id === record._id) {
                    matchRecord = {...item, studentManagement: checked};

                    return {...item, studentManagement: checked};
                  }

                  return item;
                });
                setTableData(newData);
                void handlePremissionChange(matchRecord);
              }}
            />
          );
        }
      }
    },
    {
      title: 'Student Overview',
      dataIndex: 'studentOverview',
      key: 'studentOverview',
      align: 'center' as const,
      render: (text: boolean, record: ClassDetails) => {
        if (record?.classTeacherEmail) {
          return (
            <Switch
              checked={text}
              size="small"
              className="custom-switch"
              onChange={(checked) => {
                console.warn('checked', checked);
                let matchRecord = {...record};
                const newData = tableData.map((item) => {
                  if (item._id === record._id) {
                    matchRecord = {...item, studentOverview: checked};

                    return {...item, studentOverview: checked};
                  }

                  return item;
                });
                setTableData(newData);
                void handlePremissionChange(matchRecord);
              }}
            />
          );
        }
      }
    },
    {
      title: 'Action',
      key: 'action',
      align: 'center' as const,
      render: (_: any, record: ClassDetails) => {
        if (record?.classTeacherEmail) {
          return (
            <Button
              icon={<Edit />}
              shape="circle"
              className="action-button action-btn-classes"
              onClick={() => {
                handleEditClick(record);
              }}
            />
          );
        }
      }
    }
  ];

  const academicYearToDate = (academicYear: string) => {
    const startYear = academicYear.split(' - ')[0];

    return dayjs(`${startYear}-04-01`); // Assuming academic year starts in April
  };

  const dateToAcademicYear = (date: dayjs.Dayjs) => {
    const year = date.year();
    const month = date.month(); // 0-based

    if (month >= 3) {
      // April onwards
      return `${year} - ${(year + 1).toString().slice(-2)}`;
    } else {
      return `${year - 1} - ${year.toString().slice(-2)}`;
    }
  };

  const fetchClasses = async () => {
    setIsLoading(true);
    try {
      const response = await SchoolManagement.getClassDetails(
        user?._id,
        selectedYear
      );
      console.warn('response', response);
      setTableData(response.data);
    } catch (error) {
      console.error('Error fetching departments:', error);
    } finally {
      setIsLoading(false);
      onDrawerClose();
    }
  };

  useEffect(() => {
    void fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedYear) {
      void fetchClasses();
    }
  }, [selectedYear]);

  return (
    <div className="permission-container">
      <Card bordered={false}>
        <Row justify="space-between" align="middle" className="header-row">
          <Col>
            <Title level={4} className="title-main-permission">
              Permissions
            </Title>
          </Col>
          <Col>
            <DatePicker
              picker="year"
              value={academicYearToDate(selectedYear)}
              placeholder={selectedYear}
              className="custom-datepicker"
              onChange={(value) => {
                if (value) {
                  const academicYear = dateToAcademicYear(value);
                  setSelectedYear(academicYear);
                  console.warn(`Selected academic year: ${academicYear}`);
                } else {
                  setSelectedYear(getCurrentAcademicYear());
                }
              }}
            />
          </Col>
        </Row>

        <Divider />

        <Title level={5} className="title-sub">
          Teacher Details & Permissions
        </Title>

        <Table
          className="custom-table"
          columns={columns}
          dataSource={tableData}
          pagination={{
            pageSize: 7,
            size: 'default'
          }}
          scroll={{x: 800}}
          size="middle"
          bordered
          loading={isLoading}
        />
      </Card>
      <CollegePermissionDrawer
        visible={drawerOpen}
        onClose={onDrawerClose}
        onAssign={handleAssign}
        currentTeacher={currentReassignTeacher}
        departmentList={tableData}
        loading={isLoading}
      />
    </div>
  );
};

export default Permission;
