import {PlusOutlined, CloseOutlined} from '@ant-design/icons';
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
import dayjs from 'dayjs';
import React, {useEffect, useRef, useState} from 'react';

import ClassStructureDrawer from '../../components/Drawer/ClassStuctureDrawer';
import {useAuth} from '../../context/AuthContext';
import {useMessageContext} from '../../context/MessageContext';
import {SchoolManagement} from '../../services/schoolManagement.service';
import {updateClassTeacher, ClassTeacherData} from '../../shared/types';

import {ReactComponent as EditWhite} from './../../assets/icons/Edit_Pencil_01.svg';
import {ReactComponent as Edit} from './../../assets/icons/Edit_Pencil_02.svg';
import {ReactComponent as FileDownload} from './../../assets/icons/File_Download.svg';
import {ReactComponent as FileUpload} from './../../assets/icons/File_Upload.svg';
import {ReactComponent as Trash} from './../../assets/icons/Trash_Empty.svg';

const {Title} = Typography;

interface TeacherData {
  key: string;
  classSection: string;
  teacherFirstName: string;
  teacherLastName: string;
  teacherEmail: string;
  mobile: string;
  year: string;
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

const Classes: React.FC = () => {
  // states
  const [editingKey, setEditingKey] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const messageApi = useMessageContext();
  const [selectedYear, setSelectedYear] = useState<string>(
    getCurrentAcademicYear()
  );
  const [tableData, setTableData] = useState<TeacherData[]>([]);
  const editRef = useRef<HTMLInputElement>(null);
  // const [xlFile, setXlFile] = useState<File | null>(null);
  const {user} = useAuth();

  // functions
  const fetchClassRange = async () => {
    setIsLoading(true);
    try {
      const response = await SchoolManagement.getClassDetails(
        user._id,
        selectedYear
      );
      console.warn('main response', response.data);

      if (response?.data) {
        const rows = generateTeachersRow(response.data);
        setTableData(rows);
      }

      setIsLoading(false);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      await messageApi.open({
        type: 'error',
        content: 'error fetching class range'
      });
    }
  };

  const generateTeachersRow = (data: ClassTeacherData[]): TeacherData[] => {
    return data.map((item) => ({
      key: item._id,
      classSection: `${item.class} - ${item.section}`,
      teacherFirstName: item.classTeacherFirstName || '',
      teacherLastName: item.classTeacherLastName || '',
      teacherEmail: item.classTeacherEmail || '',
      mobile: item.classTeacherMobileNumber || '',
      year: item.year
    }));
  };

  const validateTeacherDetails = async (record: TeacherData) => {
    const {teacherFirstName, teacherLastName, teacherEmail, mobile} = record;

    console.warn('record', record);

    // Check if all required fields are filled
    if (!teacherFirstName || teacherFirstName.trim() === '') {
      await message.error('First name is required');

      return false;
    }

    if (!teacherLastName || teacherLastName.trim() === '') {
      await message.error('Last name is required');

      return false;
    }

    if (!teacherEmail || teacherEmail.trim() === '') {
      await message.error('Official email is required');

      return false;
    }
    mobile?.toString();
    if (!mobile || mobile.trim() === '') {
      await message.error('Mobile number is required');

      return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(teacherEmail)) {
      await message.error('Please enter a valid email address');

      return false;
    }

    // Validate mobile number format (assuming 10 digits)
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
      await message.error('Please enter a valid 10-digit mobile number');

      return false;
    }

    // Validate name format (only letters and spaces)
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!nameRegex.test(teacherFirstName)) {
      await message.error('First name should contain only letters and spaces');

      return false;
    }

    if (!nameRegex.test(teacherLastName)) {
      await message.error('Last name should contain only letters and spaces');

      return false;
    }

    return true;
  };

  const updateTeacherDetails = async (record: TeacherData) => {
    const validate = await validateTeacherDetails(record);
    if (!validate) {
      return;
    }

    setIsLoading(true);
    setEditingKey('');
    try {
      const [classNum, section] = record.classSection.split(' - ');

      const data: updateClassTeacher = {
        schoolId: user._id,
        class: parseInt(classNum),
        section,
        classTeacherFirstName: record.teacherFirstName,
        classTeacherLastName: record.teacherLastName,
        classTeacherEmail: record.teacherEmail,
        classTeacherMobileNumber: record.mobile,
        year: record?.year
      };

      const response = await SchoolManagement.updateTeachersDetail(
        record.key,
        data
      );

      if (response?.data) {
        // Update only the edited row in the table
        setTableData((prevData) =>
          prevData.map((item) =>
            item.key === record.key
              ? {
                  ...item,
                  teacherFirstName: record.teacherFirstName,
                  teacherLastName: record.teacherLastName,
                  teacherEmail: record.teacherEmail,
                  mobile: record.mobile
                }
              : item
          )
        );

        await messageApi.open({
          type: 'success',
          content: 'Teacher details updated successfully'
        });
        setEditingKey('');
      }
    } catch (error) {
      console.error('Update error:', error);
      await messageApi.open({
        type: 'error',
        content: 'Failed to update teacher details'
      });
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

  const uploadXL = async (xlFile: File) => {
    if (!xlFile) {
      await messageApi.open({
        type: 'error',
        content: 'Please select a file first'
      });

      return;
    }
    try {
      const response = await SchoolManagement.uploadXL(xlFile);
      if (response?.data) {
        await messageApi.open({
          type: 'success',
          content: 'File uploaded successfully'
        });
        void fetchClassRange();
      }
    } catch (error) {
      console.error(error);
      await messageApi.open({
        type: 'error',
        content: 'Failed to upload XL file'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (key: string) => {
    setEditingKey(key);
    setTimeout(() => {
      editRef.current?.focus();
    }, 0);
  };

  const handleCancel = () => {
    setEditingKey('');
  };

  const handleButtonClick = () => {
    setDrawerOpen(true);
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

  const onDrawerClose = () => {
    setDrawerOpen(false);
  };

  const handleSectionAssign = () => {
    // eslint-disable-next-line no-console
    console.log('section assigned');
  };

  const handleStructureCreated = () => {
    void fetchClassRange();
  };

  // useEffects
  useEffect(() => {
    void fetchClassRange();
  }, [setTableData]);

  useEffect(() => {
    if (selectedYear) {
      void fetchClassRange();
    }
  }, [selectedYear]);

  // table data values
  const columns = [
    {
      title: 'Class & Section',
      dataIndex: 'classSection',
      key: 'classSection',
      width: '12%',
      render: (text: string) => <div className="custom-cell">{text}</div>
    },
    {
      title: 'First Name',
      dataIndex: 'teacherFirstName',
      key: 'teacherFirstName',
      width: '12%',
      render: (text: string, record: TeacherData) => {
        const isEditing = record.key === editingKey;

        return isEditing ? (
          <div
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <input
              value={text}
              ref={editRef}
              onChange={(e) => {
                e.stopPropagation();
                const newData = tableData.map((item) => {
                  if (item.key === record.key) {
                    return {...item, teacherFirstName: e.target.value};
                  }

                  return item;
                });
                setTableData(newData);
              }}
            />
          </div>
        ) : (
          text
        );
      }
    },
    {
      title: 'Last Name',
      dataIndex: 'teacherLastName',
      key: 'teacherLastName',
      width: '12%',
      render: (text: string, record: TeacherData) => {
        const isEditing = record.key === editingKey;

        return isEditing ? (
          <input
            value={text}
            onChange={(e) => {
              const newData = tableData.map((item) => {
                if (item.key === record.key) {
                  return {...item, teacherLastName: e.target.value};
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
      title: 'Email',
      dataIndex: 'teacherEmail',
      key: 'teacherEmail',
      width: '16%',
      render: (text: string, record: TeacherData) => {
        const isEditing = record.key === editingKey;

        return isEditing ? (
          <input
            value={text}
            onChange={(e) => {
              const newData = tableData.map((item) => {
                if (item.key === record.key) {
                  return {...item, teacherEmail: e.target.value.trim()};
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
      dataIndex: 'mobile',
      key: 'mobile',
      width: '12%',
      render: (text: string, record: TeacherData) => {
        const isEditing = record.key === editingKey;

        return isEditing ? (
          <input
            value={text}
            onChange={(e) => {
              const newData = tableData.map((item) => {
                if (item.key === record.key) {
                  return {...item, mobile: e.target.value};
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
      width: '12%',
      render: (_: any, record: TeacherData) => {
        const isEditing = record.key === editingKey;

        return (
          <Space size="middle" align="center">
            {isEditing ? (
              <>
                <Button
                  shape="circle"
                  icon={<PlusOutlined />}
                  style={{cursor: 'pointer', color: 'black'}}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    void updateTeacherDetails(record);
                  }}
                  className="action-btn-classes"
                />
                <Button
                  shape="circle"
                  className="action-btn-classes"
                  icon={<CloseOutlined />}
                  style={{cursor: 'pointer', color: 'black'}}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleCancel();
                  }}
                />
              </>
            ) : (
              <>
                <Button
                  icon={<Edit />}
                  shape="circle"
                  className="action-button action-btn-classes"
                  onClick={() => {
                    handleEdit(record.key);
                  }}
                />
                {/* <Popconfirm
                  title={
                    'Are you sure you want to delete class and teacher assign?'
                  }
                  onConfirm={() => {
                    void (async () => {
                      setIsLoading(true);
                      try {
                        const response =
                          await SchoolManagement.deleteClassAndTeacher(
                            record.key
                          );
                        await fetchClassRange();
                        await message.success(response.message);
                      } catch (error: any) {
                        await message.error(error?.message);
                      } finally {
                        setIsLoading(false);
                      }
                    })();
                  }}
                  okText={'yes'}
                  cancelText={'No'}
                  placement="topRight"
                >
                  <Button
                    icon={<Trash />}
                    shape="circle"
                    className="action-button action-btn-classes"
                  />
                </Popconfirm> */}
                <Dropdown
                  overlay={
                    <Menu>
                      <Menu.Item key="deleteWithClass">
                        <Popconfirm
                          title="Are you sure you want to delete HOD along with the department?"
                          onConfirm={() => {
                            void (async () => {
                              setIsLoading(true);
                              try {
                                const response =
                                  await SchoolManagement.deleteClassAndTeacher(
                                    record.key
                                  );
                                await fetchClassRange();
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
                            Delete with class
                          </span>
                        </Popconfirm>
                      </Menu.Item>

                      <Menu.Item key="deleteWithoutClass">
                        <Popconfirm
                          title="Are you sure you want to delete only the HOD (keep department)?"
                          onConfirm={() => {
                            void (async () => {
                              setIsLoading(true);
                              try {
                                const [classNum, section] =
                                  record.classSection.split(' - ');
                                // Assuming you have a different API method for deleting only HOD
                                const response =
                                  await SchoolManagement.updateTeachersDetail(
                                    record.key,
                                    {
                                      schoolId: user._id,
                                      class: parseInt(classNum),
                                      section,
                                      classTeacherFirstName: '',
                                      classTeacherLastName: '',
                                      classTeacherEmail: '',
                                      classTeacherMobileNumber: '',
                                      year: record?.year
                                    }
                                  );
                                await fetchClassRange();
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
                            Delete Class Teacher Only
                          </span>
                        </Popconfirm>
                      </Menu.Item>
                    </Menu>
                  }
                  trigger={['click']}
                  placement="bottomRight"
                >
                  <Button
                    icon={<Trash />}
                    shape="circle"
                    className="action-button action-btn-classes"
                  />
                </Dropdown>
              </>
            )}
          </Space>
        );
      }
    }
  ];

  const customEmptyText = () => (
    <div style={{padding: '16px 0', color: '#777986', textAlign: 'start'}}>
      Let&#39;s start by creating a class structure.
    </div>
  );

  const defaultSections = [
    {id: '1', section: 'A'},
    {id: '2', section: 'B'},
    {id: '3', section: 'C'},
    {id: '4', section: 'D'}
  ];

  return (
    <div className="classes-container">
      <Card bordered={false}>
        {/* Header row with title and date selector */}
        <Row justify="space-between" align="middle" className="header-row">
          <Col>
            <Title level={4} style={{margin: 0}}>
              Classes Management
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
          <Col>
            <Title level={5} style={{margin: 0}}>
              Class Teacher Details
            </Title>
          </Col>
          <Col>
            <Space className="action-buttons">
              <Button
                type="primary"
                icon={tableData.length <= 0 ? <PlusOutlined /> : <EditWhite />}
                onClick={handleButtonClick}
              >
                {tableData.length <= 0
                  ? 'Create Class Structure'
                  : 'Change Structure'}
              </Button>
              <Button
                type="default"
                className="classes-btn-secondary"
                icon={<FileDownload />}
                onClick={downloadSampleExcel}
              >
                Download Sample
              </Button>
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
                icon={<FileUpload />}
                className="classes-btn-secondary"
                onClick={() => {
                  document.getElementById('fileInput')?.click();
                }}
              >
                Bulk Upload
              </Button>
            </Space>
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
          bordered
          locale={{
            emptyText: customEmptyText()
          }}
          loading={isLoading}
        />
      </Card>

      <ClassStructureDrawer
        visible={drawerOpen}
        onClose={onDrawerClose}
        onAssign={handleSectionAssign}
        newSection={defaultSections}
        onStructureCreated={handleStructureCreated}
        selectedYear={selectedYear}
      />
    </div>
  );
};

export default Classes;
