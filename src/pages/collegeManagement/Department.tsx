import {
  PlusOutlined,
  DownloadOutlined,
  UploadOutlined,
  EditOutlined,
  ClearOutlined,
  DeleteOutlined
} from '@ant-design/icons';
import {
  Typography,
  Card,
  Button,
  Table,
  Space,
  Row,
  Col,
  Divider,
  DatePicker,
  message,
  Popconfirm,
  Dropdown,
  Menu
} from 'antd';
import {useForm} from 'antd/es/form/Form';
import dayjs from 'dayjs';
import React, {useEffect, useRef, useState} from 'react';

import DepartmentStructureDrawer from '../../components/Drawer/DepartmentStructureDrawer';
import {useAuth} from '../../context/AuthContext';
import {DepartmentManagementService} from '../../services/collegeMangement/departmentMangement.service';

const {Title} = Typography;

interface TeacherData {
  _id: string;
  collegeId: string;
  departmentName: string;
  firstName?: string;
  lastName?: string;
  officialEmailId?: string;
  mobileNumber?: string;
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

const Department: React.FC = () => {
  // states
  const [editingKey, setEditingKey] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [createDepartmentLoading, setCreateDepartmentLoading] = useState(false);
  const [tableData, setTableData] = useState<TeacherData[]>([]);
  const [addDepartments, setAddDepartments] = useState<string[]>([]);
  const [selectedYear, setSelectedYear] = useState<string>(
    getCurrentAcademicYear()
  );
  const editRef = useRef<HTMLInputElement>(null);
  const [departmentForm] = useForm();
  const {user} = useAuth();

  // console.warn(tableData);

  // Validation function for HOD details
  const validateHodDetails = async (record: TeacherData) => {
    const {firstName, lastName, officialEmailId, mobileNumber} = record;

    console.warn('record', record);

    // Check if all required fields are filled
    if (!firstName || firstName.trim() === '') {
      await message.error('First name is required');

      return false;
    }

    if (!lastName || lastName.trim() === '') {
      await message.error('Last name is required');

      return false;
    }

    if (!officialEmailId || officialEmailId.trim() === '') {
      await message.error('Official email is required');

      return false;
    }
    mobileNumber?.toString();
    if (!mobileNumber || mobileNumber.trim() === '') {
      await message.error('Mobile number is required');

      return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(officialEmailId)) {
      await message.error('Please enter a valid email address');

      return false;
    }

    // Validate mobile number format (assuming 10 digits)
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobileNumber)) {
      await message.error('Please enter a valid 10-digit mobile number');

      return false;
    }

    // Validate name format (only letters and spaces)
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!nameRegex.test(firstName)) {
      await message.error('First name should contain only letters and spaces');

      return false;
    }

    if (!nameRegex.test(lastName)) {
      await message.error('Last name should contain only letters and spaces');

      return false;
    }

    return true;
  };

  // Helper function to convert academic year string to dayjs object
  const academicYearToDate = (academicYear: string) => {
    const startYear = academicYear.split(' - ')[0];

    return dayjs(`${startYear}-04-01`); // Assuming academic year starts in April
  };

  // Helper function to convert dayjs object to academic year string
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

  const handleEdit = (key: string) => {
    setEditingKey(key);
    setTimeout(() => {
      editRef.current?.focus();
    }, 0);
  };

  const handleButtonClick = () => {
    setDrawerOpen(true);
  };

  const onDrawerClose = () => {
    setAddDepartments([]);
    departmentForm?.resetFields();
    setDrawerOpen(false);
  };

  const assignHodInDepartment = async (record: TeacherData) => {
    // Validate HOD details before saving
    const validate = await validateHodDetails(record);
    if (!validate) {
      return;
    }
    setIsLoading(true);
    setEditingKey('');
    console.warn('assignHodInDepartment', record);

    try {
      const response = await DepartmentManagementService.addHodInfo(record);
      console.warn('response', response);
      await message.success('HOD assigned successfully');
    } catch (error) {
      console.error(error);
      await message.error('Error assigning HOD');
    } finally {
      setIsLoading(false);
    }
  };

  // table data values
  const columns = [
    {
      title: 'Department',
      dataIndex: 'departmentName',
      key: 'departmentName',
      width: '16%',
      responsive: ['xs', 'sm', 'md', 'lg', 'xl'] as any,
      render: (text: string) => <div className="custom-cell">{text}</div>
    },
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
      width: '16%',
      responsive: ['sm', 'md', 'lg', 'xl'] as any,
      render: (text: string, record: TeacherData) => {
        const isEditing = record._id === editingKey;

        return isEditing ? (
          <input
            ref={editRef}
            value={text}
            style={{height: '25px'}}
            onChange={(e) => {
              const newData = tableData.map((item) => {
                if (item._id === record._id) {
                  return {
                    ...item,
                    firstName:
                      e.target.value.charAt(0).toUpperCase() +
                      e.target.value.slice(1)
                  };
                }

                return item;
              });
              setTableData(newData);
            }}
          />
        ) : (
          text
        );
      }
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName',
      key: 'lastName',
      width: '16%',
      responsive: ['md', 'lg', 'xl'] as any,
      render: (text: string, record: TeacherData) => {
        const isEditing = record._id === editingKey;

        return isEditing ? (
          <input
            value={text}
            style={{height: '20px'}}
            onChange={(e) => {
              const newData = tableData.map((item) => {
                if (item._id === record._id) {
                  return {...item, lastName: e.target.value};
                }

                return item;
              });
              setTableData(newData);
            }}
          />
        ) : (
          text
        );
      }
    },
    {
      title: 'Official Email',
      dataIndex: 'officialEmailId',
      key: 'officialEmailId',
      width: '20%',
      responsive: ['lg', 'xl'] as any,
      render: (text: string, record: TeacherData) => {
        const isEditing = record._id === editingKey;

        return isEditing ? (
          <input
            value={text}
            style={{height: '20px'}}
            onChange={(e) => {
              const newData = tableData.map((item) => {
                if (item._id === record._id) {
                  return {...item, officialEmailId: e.target.value.trim()};
                }

                return item;
              });
              setTableData(newData);
            }}
          />
        ) : (
          text
        );
      }
    },
    {
      title: 'Mobile No.',
      dataIndex: 'mobileNumber',
      key: 'mobileNumber',
      width: '16%',
      responsive: ['xl'] as any,
      render: (text: string, record: TeacherData) => {
        const isEditing = record._id === editingKey;

        return isEditing ? (
          <input
            value={text}
            style={{height: '20px'}}
            onChange={(e) => {
              const newData = tableData.map((item) => {
                if (item._id === record._id) {
                  return {...item, mobileNumber: e.target.value};
                }

                return item;
              });
              setTableData(newData);
            }}
          />
        ) : (
          text
        );
      }
    },
    {
      title: 'Action',
      key: 'action',
      width: '16%',
      responsive: ['xs', 'sm', 'md', 'lg', 'xl'] as any,
      fixed: 'right' as any,
      render: (_: any, record: TeacherData) => {
        const isEditing = record._id === editingKey;

        return (
          <Space size="middle" align="center">
            {isEditing ? (
              <>
                <PlusOutlined
                  style={{cursor: 'pointer', color: 'green'}}
                  onClick={() => {
                    void assignHodInDepartment(record);
                  }}
                />
                <ClearOutlined
                  style={{cursor: 'pointer', color: 'red'}}
                  onClick={() => {
                    setEditingKey('');
                    // Reset the table data for the current record to empty values
                    const newData = tableData.map((item) => {
                      if (item._id === record._id) {
                        return {
                          ...item,
                          firstName: '',
                          lastName: '',
                          officialEmailId: '',
                          mobileNumber: ''
                        };
                      }

                      return item;
                    });
                    setTableData(newData);
                  }}
                />
              </>
            ) : (
              <>
                <Button
                  icon={<EditOutlined />}
                  shape="circle"
                  className="action-button"
                  onClick={() => {
                    handleEdit(record._id);
                  }}
                />
                <Dropdown
                  overlay={
                    <Menu>
                      <Menu.Item key="deleteWithDept">
                        <Popconfirm
                          title="Are you sure you want to delete HOD along with the department?"
                          onConfirm={() => {
                            void (async () => {
                              setIsLoading(true);
                              try {
                                const response =
                                  await DepartmentManagementService.deleteHodAndDepartment(
                                    record._id
                                  );
                                await fetchDepartments();
                                console.warn(response);
                                await message.success(response.message);
                              } catch (error: any) {
                                await message.error(error?.message);
                              } finally {
                                setIsLoading(false);
                              }
                            })();
                          }}
                          okText="Yes"
                          cancelText="No"
                          placement="topRight"
                        >
                          <span style={{color: '#ff4d4f'}}>
                            Delete with Department
                          </span>
                        </Popconfirm>
                      </Menu.Item>

                      <Menu.Item key="deleteWithoutDept">
                        <Popconfirm
                          title="Are you sure you want to delete only the HOD (keep department)?"
                          onConfirm={() => {
                            void (async () => {
                              setIsLoading(true);
                              try {
                                // Assuming you have a different API method for deleting only HOD
                                const response =
                                  await DepartmentManagementService.addHodInfo({
                                    _id: record._id,
                                    collegeId: record.collegeId,
                                    departmentName: record.departmentName,
                                    firstName: '',
                                    lastName: '',
                                    officialEmailId: '',
                                    mobileNumber: ''
                                  });
                                await fetchDepartments();
                                console.warn(response);
                                await message.success(response.message);
                              } catch (error: any) {
                                await message.error(error?.message);
                              } finally {
                                setIsLoading(false);
                              }
                            })();
                          }}
                          okText="Yes"
                          cancelText="No"
                          placement="topRight"
                        >
                          <span style={{color: '#ff7a00'}}>
                            Delete HOD Only
                          </span>
                        </Popconfirm>
                      </Menu.Item>
                    </Menu>
                  }
                  trigger={['click']}
                  placement="bottomRight"
                >
                  <Button
                    icon={<DeleteOutlined />}
                    shape="circle"
                    className="action-button"
                  />
                </Dropdown>
              </>
            )}
          </Space>
        );
      }
    }
  ];

  const uploadXL = async (xlFile: File) => {
    if (!xlFile) {
      await message.error('Please select a file');

      return;
    }
    setIsLoading(true);
    try {
      const response = await DepartmentManagementService.uploadXL(xlFile);
      if (response?.data) {
        await message.success('XL file uploaded successfully');
        await fetchDepartments();
      }
    } catch (error) {
      console.error(error);
      await message.error('Error uploading XL file');
    } finally {
      setIsLoading(false);
    }
  };

  const downloadSampleExcel = () => {
    const link = document.createElement('a');
    link.href = '/assets/samples/student_sample.xlsx'; // Path to your file in public folder
    link.download = 'Bharat_Carbon_Student_Sample.xlsx'; // This forces download
    link.style.display = 'none'; // Hide the link
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (values: any) => {
    console.warn('Form values:', values);
    setCreateDepartmentLoading(true);
    const departments: any = [];
    addDepartments?.forEach((item: any) => {
      departments.push({
        year: selectedYear,
        collegeId: user?._id,
        departmentName: item
      });
    });

    try {
      const response = await DepartmentManagementService.createDepartment({
        departments
      });
      void fetchDepartments();
      await message.success(response.message);
    } catch (error) {
      console.error('Error adding departments:', error);
      await message.error('Error adding departments');
    } finally {
      setCreateDepartmentLoading(false);
    }

    // Handle form submission here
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

  useEffect(() => {
    void fetchDepartments();
  }, []);

  useEffect(() => {
    if (selectedYear) {
      void fetchDepartments();
    }
  }, [selectedYear]);

  console.warn('selected Year', selectedYear);

  return (
    <div className="classes-container">
      <Card bordered={false}>
        {/* Header row with title and date selector */}
        <Row justify="space-between" align="middle" className="header-row">
          <Col>
            <Title level={4} style={{margin: 0}}>
              Department Management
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
        <Divider></Divider>

        {/* Subheader with title and action buttons */}
        <Row justify="space-between" align="middle" className="subheader-row">
          <Col style={{marginBottom: '10px'}}>
            <Title level={5} style={{margin: 0}}>
              Head of Department Details
            </Title>
          </Col>
          <Col style={{marginBottom: '10px'}}>
            <Row
              className="action-buttons justify-content-space-between"
              gutter={[16, 16]}
            >
              {/* <Space > */}
              <Col>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={handleButtonClick}
                >
                  Create Department Structure
                </Button>
              </Col>
              <Col>
                <Button
                  icon={<DownloadOutlined />}
                  onClick={downloadSampleExcel}
                >
                  Download Sample
                </Button>
              </Col>
              <Col>
                <input
                  type="file"
                  accept=".xlsx,.xls"
                  style={{display: 'none'}}
                  id="fileInput"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      void uploadXL(file);
                    }
                  }}
                />
                <Button
                  icon={<UploadOutlined />}
                  onClick={() => {
                    document.getElementById('fileInput')?.click();
                  }}
                  disabled={isLoading}
                  loading={isLoading}
                >
                  Bulk Upload
                </Button>
              </Col>
              {/* </Space> */}
            </Row>
          </Col>
        </Row>

        {/* Table component */}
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
          loading={isLoading || createDepartmentLoading}
          bordered
        />
      </Card>

      <DepartmentStructureDrawer
        visible={drawerOpen}
        onClose={onDrawerClose}
        onSubmit={() => {
          void handleSubmit(departmentForm.getFieldsValue());
        }}
        form={departmentForm}
        AddDepartments={addDepartments}
        setAddDepartments={setAddDepartments}
        loading={createDepartmentLoading}
      />
    </div>
  );
};

export default Department;
