/* eslint-disable no-console */
import {EditOutlined} from '@ant-design/icons';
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
import {DepartmentManagementService} from '../../services/collegeMangement/departmentMangement.service';

const {Title} = Typography;

// Define interface for teacher data
interface TeacherData {
  _id: string;
  collegeId: string;
  departmentName: string;
  firstName?: string;
  lastName?: string;
  officialEmailId?: string;
  mobileNumber?: string;
  studentManagement?: boolean;
  studentOverview?: boolean;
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

const CollegePermission: React.FC = () => {
  // State for drawer visibility and current teacher
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [tableData, setTableData] = useState<TeacherData[]>([]);
  const [selectedYear, setSelectedYear] = useState<string>(
    getCurrentAcademicYear()
  );
  const [currentReassignHod, setCurrentReassignHod] =
    useState<TeacherData | null>(null);
  const {user} = useAuth();

  // Handler for edit button click
  const handleEditClick = (record: TeacherData) => {
    setCurrentReassignHod(record);
    setDrawerOpen(true);
    // Optionally set current teacher here if needed
  };

  // Handler for closing the drawer
  const onDrawerClose = () => {
    setDrawerOpen(false);
  };

  const fetchDepartments = async () => {
    setIsLoading(true);
    try {
      const response = await DepartmentManagementService.getDepartmentsList(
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

  // const [selectedTeacher, setSelectedTeacher] = useState<string>('');
  const handleAssign = async (departmentId: string, teacher: any) => {
    setIsLoading(true);
    try {
      await DepartmentManagementService.addHodInfo({
        _id: departmentId,
        collegeId: teacher.collegeId,
        departmentName: teacher.departmentName,
        firstName: teacher.firstName,
        lastName: teacher.lastName,
        officialEmailId: teacher.officialEmailId,
        mobileNumber: teacher.mobileNumber
      });
      console.log('Assigned new teacher:', departmentId);
      void fetchDepartments();
    } catch (error) {
      console.warn('Error assigning new teacher:', error);
    }
  };

  const handlePremissionChange = async (record: TeacherData) => {
    console.log('Permission changed for teacher:', record);
    setIsLoading(true);
    try {
      const response = await DepartmentManagementService.addHodInfo(record);
      console.warn('response', response);
      await message.success('Hod permission updated successfully');
    } catch (error) {
      console.warn('Error updating teacher permission:', error);
      await message.error('Failed to update hod permission');
    } finally {
      setIsLoading(false);
    }
    // Handle the permission change logic here
  };

  // Define table columns
  const columns = [
    {
      title: 'Department',
      dataIndex: 'departmentName',
      key: 'departmentName',
      render: (text: string) => <div className="custom-cell">{text}</div>
    },
    {
      title: 'Teacher Name',
      dataIndex: 'firstName',
      key: 'firstName'
    },
    {
      title: 'Email Id',
      dataIndex: 'officialEmailId',
      key: 'officialEmailId'
    },
    {
      title: 'Student Management',
      dataIndex: 'studentManagement',
      key: 'studentManagement',
      align: 'center' as const,
      render: (text: boolean, record: TeacherData) => {
        if (record?.officialEmailId) {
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
      render: (text: boolean, record: TeacherData) => {
        if (record?.officialEmailId) {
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
      render: (_: any, record: TeacherData) => {
        if (record?.officialEmailId) {
          return (
            <Button
              icon={<EditOutlined />}
              shape="circle"
              className="action-button"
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

  useEffect(() => {
    void fetchDepartments();
  }, []);

  useEffect(() => {
    if (selectedYear) {
      void fetchDepartments();
    }
  }, [selectedYear]);

  return (
    <div className="permission-container">
      <Card bordered={false}>
        <Row justify="space-between" align="middle" className="header-row">
          <Col>
            <Title level={4} className="title-main">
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
          Lecturer Details & Permissions
        </Title>

        <Table
          className="custom-table"
          columns={columns}
          dataSource={tableData}
          pagination={{
            pageSize: 7,
            size: 'default'
          }}
          loading={isLoading}
          bordered
          scroll={{x: 800}}
          size="middle"
        />
      </Card>
      <CollegePermissionDrawer
        visible={drawerOpen}
        onClose={onDrawerClose}
        onAssign={handleAssign}
        currentTeacher={currentReassignHod}
        departmentList={tableData}
        loading={isLoading}
      />
    </div>
  );
};

export default CollegePermission;
