import {CloseOutlined, DeleteOutlined, PlusOutlined} from '@ant-design/icons';
import {
  Typography,
  Card,
  Button,
  Table,
  Space,
  Row,
  Col,
  Select,
  DatePicker,
  Divider,
  message,
  Popconfirm
} from 'antd';
import dayjs from 'dayjs';
import React, {useEffect, useRef, useState} from 'react';

import {ReactComponent as AddPlus} from '../../assets/icons/Add_Plus.svg';
import {ReactComponent as DownloadFileIcon} from '../../assets/icons/File_Download.svg';
import {useAuth} from '../../context/AuthContext';
import {SchoolManagement} from '../../services/schoolManagement.service';
import {StudentMangementService} from '../../services/studentMangement.service';
import {ClassBySectionType, studentType} from '../../shared/types';

import {ReactComponent as Edit} from './../../assets/icons/Edit_Pencil_02.svg';

const {Title} = Typography;
const {Option} = Select;

const createNewStudent = {
  firstName: '',
  lastName: '',
  _id: '',
  email: '',
  mobileNumber: '',
  schoolCollegeId: '',
  isNew: true
};

const getCurrentAcademicYear = (): string => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  if (currentMonth >= 3) {
    return `${currentYear} - ${(currentYear + 1).toString().slice(-2)}`;
  } else {
    return `${currentYear - 1} - ${currentYear.toString().slice(-2)}`;
  }
};

const Students: React.FC = () => {
  const [editingKey, setEditingKey] = useState<string>('');
  const [studentsData, setStudentsData] = useState<studentType[]>([
    createNewStudent
  ]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedYear, setSelectedYear] = useState<string>(
    getCurrentAcademicYear()
  );
  const [selectedClass, setSelectedClass] = useState<number>();
  const [selectedSection, setSelectedSection] = useState<string>();
  const [classeSections, setClasseSections] = useState<ClassBySectionType[]>(
    []
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const {currentLoggedInData} = useAuth();
  const editRef = useRef<HTMLInputElement>(null);

  const handleEdit = (key: string) => {
    setEditingKey(key);
    setTimeout(() => {
      editRef.current?.focus();
    }, 0);
  };

  const validateStudentDetails = async (record: any) => {
    const {firstName, lastName, email, mobileNumber} = record;

    console.warn('record', record);

    if (!firstName || firstName.trim() === '') {
      await message.error('First name is required');

      return false;
    }

    if (!lastName || lastName.trim() === '') {
      await message.error('Last name is required');

      return false;
    }

    if (!email || email.trim() === '') {
      await message.error('Official email is required');

      return false;
    }
    mobileNumber.toString();
    if (!mobileNumber || mobileNumber?.trim() === '') {
      await message.error('Mobile number is required');

      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      await message.error('Please enter a valid email address');

      return false;
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobileNumber)) {
      await message.error('Please enter a valid 10-digit mobile number');

      return false;
    }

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

  const addNewStudent = async (values: any) => {
    const validate = await validateStudentDetails(values);
    if (!validate) {
      return;
    }

    setLoading(true);
    try {
      const data = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        mobileNumber: values.mobileNumber,
        year: selectedYear,
        class: selectedClass,
        section: selectedSection,
        schoolCollegeId: currentLoggedInData?.institute?.schoolCollegeId
      };
      await StudentMangementService.createStudent(data);
      setStudentsData([createNewStudent]);
      await fetchStudents();
      await message.success('Student Created Successfully');
    } catch (error) {
      console.error('Error saving student:', error);
      await message.error('Error creating student');
    } finally {
      setLoading(false);
    }
  };

  const handleEditStudent = async (values: any) => {
    console.warn('student data:', values);
    setLoading(true);

    try {
      const data = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        mobileNumber: values.mobileNumber,
        schoolCollegeId: currentLoggedInData?.institute?.schoolCollegeId
      };
      await StudentMangementService.updateStudent(values._id, data);
      setStudentsData([createNewStudent]);
      setEditingKey('');
      await fetchStudents();
      await message.success('Student updated Successfully');
    } catch (error: any) {
      console.error('Error saving student:', error);
      void message.error({
        content: `Error saving student: ${error?.message || 'Unknown error'}`,
        duration: 3
      });
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
      render: (text: string, record: studentType) => {
        const isEditing = record._id === editingKey;

        return isEditing ? (
          <input
            ref={editRef}
            value={text}
            style={{height: '20px'}}
            placeholder="First Name"
            onChange={(e) => {
              const newData = studentsData.map((item) => {
                if (item._id === record._id) {
                  return {...item, firstName: e.target.value};
                }

                return item;
              });
              setStudentsData(newData);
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
      render: (text: string, record: studentType) => {
        const isEditing = record._id === editingKey;

        return isEditing ? (
          <input
            value={text}
            style={{height: '20px'}}
            placeholder="Last Name"
            onChange={(e) => {
              const newData = studentsData.map((item) => {
                if (item._id === record._id) {
                  return {...item, lastName: e.target.value};
                }

                return item;
              });
              setStudentsData(newData);
            }}
          />
        ) : (
          text
        );
      }
    },
    {
      title: 'Student Id',
      dataIndex: '_id',
      key: '_id',
      render: (text: string, record: studentType) => {
        const isEditing = record._id === editingKey;

        return isEditing ? (
          <input
            value={text}
            style={{height: '20px'}}
            placeholder="Student Id"
            disabled
          />
        ) : (
          text
        );
      }
    },
    {
      title: 'Official Email Id',
      dataIndex: 'email',
      key: 'email',
      render: (text: string, record: studentType) => {
        const isEditing = record._id === editingKey;

        return isEditing ? (
          <input
            value={text}
            style={{height: '20px'}}
            placeholder="Official Email Id"
            onChange={(e) => {
              const newData = studentsData.map((item) => {
                if (item._id === record._id) {
                  return {...item, email: e.target.value};
                }

                return item;
              });
              setStudentsData(newData);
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
      render: (text: string, record: studentType) => {
        const isEditing = record._id === editingKey;

        return isEditing ? (
          <input
            value={text}
            style={{height: '20px'}}
            placeholder="Mobile No."
            onChange={(e) => {
              const newData = studentsData.map((item) => {
                if (item._id === record._id) {
                  return {...item, mobileNumber: e.target.value};
                }

                return item;
              });
              setStudentsData(newData);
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
      render: (_: any, record: studentType) => {
        const isEditing = record._id === editingKey;

        return (
          <Space size="middle" align="center">
            {record.isNew ? (
              <Button
                type="primary"
                shape="circle"
                icon={<AddPlus />}
                style={{
                  background: '#719A5D',
                  borderColor: '#52c41a'
                }}
                onClick={() => {
                  void addNewStudent(record);
                }}
                disabled={classeSections.length === 0}
              />
            ) : !isEditing ? (
              <>
                <Button
                  icon={<Edit />}
                  shape="circle"
                  className="action-button"
                  onClick={() => {
                    handleEdit(record._id);
                  }}
                />
                <Popconfirm
                  title={'Are you sure you want to delete student?'}
                  onConfirm={() => {
                    void (async () => {
                      setIsLoading(true);
                      try {
                        const response =
                          await StudentMangementService.deleteStudent(
                            record._id
                          );
                        setStudentsData([createNewStudent]);
                        await fetchStudents();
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
                    icon={<DeleteOutlined />}
                    shape="circle"
                    className="action-button"
                  />
                </Popconfirm>
              </>
            ) : (
              <>
                <Button
                  icon={<PlusOutlined />}
                  shape="circle"
                  className="action-button  "
                  onClick={() => {
                    void handleEditStudent(record);
                  }}
                />
                <Button
                  icon={<CloseOutlined />}
                  shape="circle"
                  className="action-button "
                  onClick={() => {
                    setEditingKey('');
                  }}
                />
              </>
            )}
          </Space>
        );
      }
    }
  ];

  const downloadSampleExcel = () => {
    const link = document.createElement('a');
    link.href = '/assets/samples/student_sample.xlsx';
    link.download = 'Bharat_Carbon_Student_Sample.xlsx';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleClassChange = (value: number) => {
    console.warn(`Selected class: ${value}`);
    setStudentsData([createNewStudent]);
    setSelectedClass(value);
    const selectedClassData = classeSections.find(
      (item) => item.class === value
    );
    if (selectedClassData && selectedClassData.sections.length > 0) {
      setSelectedSection(selectedClassData.sections[0]);
    }
  };

  const fetchClassAndSection = async () => {
    setLoading(true);
    try {
      const res = await SchoolManagement.getClassBySectionList(
        currentLoggedInData?.institute?.schoolCollegeId,
        selectedYear
      );
      setSelectedClass(res?.data[0]?.class);
      setSelectedSection(res?.data[0]?.sections[0]);
      setClasseSections(res?.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    setLoading(true);
    const data = {
      year: selectedYear,
      class: selectedClass,
      section: selectedSection
    };
    try {
      const response =
        await StudentMangementService.getStudentsByClassAndSectionOrDepartment(
          currentLoggedInData?.institute?.schoolCollegeId,
          data
        );
      setStudentsData((prevStudents) => [...response.data, ...prevStudents]);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const academicYearToDate = (academicYear: string) => {
    const startYear = academicYear.split(' - ')[0];

    return dayjs(`${startYear}-04-01`);
  };

  const dateToAcademicYear = (date: dayjs.Dayjs) => {
    const year = date.year();
    const month = date.month();

    if (month >= 3) {
      return `${year} - ${(year + 1).toString().slice(-2)}`;
    } else {
      return `${year - 1} - ${year.toString().slice(-2)}`;
    }
  };

  const uploadXL = async (xlFile: File) => {
    if (!xlFile) {
      await message.error('Please select a file');

      return;
    }
    setIsLoading(true);
    try {
      const response = await StudentMangementService.uploadXL(xlFile);
      if (response?.data) {
        setStudentsData([createNewStudent]);
        await message.success('XL file uploaded successfully');
        void fetchStudents();
      }
    } catch (error) {
      console.error(error);
      await message.error('Error uploading XL file');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedYear) {
      void fetchClassAndSection();
    }
  }, [selectedYear]);

  // console

  useEffect(() => {
    if (selectedYear && selectedClass && selectedSection) {
      void fetchStudents();
    }
  }, [selectedYear, selectedClass, selectedSection]);

  return (
    <div className="classes-container">
      <>
        <Card bordered={false}>
          <Row justify="space-between" align="middle">
            <Col>
              <Title level={4} className="title-main">
                Students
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
                    setStudentsData([createNewStudent]);
                    setSelectedYear(academicYear);
                  } else {
                    setStudentsData([createNewStudent]);
                    setSelectedYear(getCurrentAcademicYear());
                  }
                }}
              />
            </Col>
          </Row>
          <Divider></Divider>
          <Row
            justify="space-between"
            align="middle"
            className="student-details-row"
            style={{marginBottom: 20}}
          >
            <Col>
              <Title level={5} style={{margin: 0, fontWeight: 700}}>
                Student Details
              </Title>
            </Col>
            <Col>
              <Space size="middle">
                <Select
                  value={selectedClass}
                  style={{width: 160}}
                  className="custom-select"
                  onChange={handleClassChange}
                >
                  {classeSections?.map((item) => (
                    <Option key={item.class} value={item.class}>
                      Class{item.class}
                    </Option>
                  ))}
                </Select>

                <Select
                  value={selectedSection}
                  style={{width: 160}}
                  className="custom-select"
                  onChange={(value) => {
                    setStudentsData([createNewStudent]);
                    setSelectedSection(value);
                  }}
                >
                  {classeSections
                    ?.find((item) => item.class === selectedClass)
                    ?.sections?.map((item) => (
                      <Option key={item} value={item}>
                        Section{item}
                      </Option>
                    ))}
                </Select>

                <Button
                  icon={
                    <DownloadFileIcon
                      style={{
                        width: 16,
                        height: 16,
                        marginTop: '2.5px',
                        color: '#719A5D'
                      }}
                    />
                  }
                  style={{borderColor: '#435B37', color: '#719A5D'}}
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
                  icon={
                    <DownloadFileIcon
                      style={{
                        width: 16,
                        height: 16,
                        marginTop: '2.5px',
                        color: '#719A5D'
                      }}
                    />
                  }
                  style={{borderColor: '#435B37', color: '#719A5D'}}
                  onClick={() => {
                    document.getElementById('fileInput')?.click();
                  }}
                  disabled={isLoading}
                  loading={isLoading}
                >
                  Bulk Upload
                </Button>
              </Space>
            </Col>
          </Row>

          <Table
            className="custom-table"
            columns={columns}
            dataSource={studentsData}
            loading={loading || isLoading}
            pagination={{
              pageSize: 7,
              size: 'default'
            }}
            bordered
            scroll={{x: 800}}
            size="middle"
            style={{
              backgroundColor: 'white',
              borderRadius: '4px',
              fontWeight: 700
            }}
          />
        </Card>
      </>
    </div>
  );
};

export default Students;
