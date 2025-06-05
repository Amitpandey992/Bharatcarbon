/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  DeleteOutlined,
  EditOutlined,
  PlusCircleFilled
} from '@ant-design/icons';
import {
  Typography,
  Card,
  Button,
  Table,
  Space,
  Row,
  Col,
  Select,
  Input,
  DatePicker,
  Divider,
  Form,
  message,
  Popconfirm
} from 'antd';
import dayjs from 'dayjs';
import React, {useEffect, useState} from 'react';

import {ReactComponent as DownloadFileIcon} from '../../assets/icons/File_Download.svg';
// import sampleExcelFile from '../../assets/samples/student_sample.xlsx';
import StudentDetailsDrawer from '../../components/Drawer/StudentDetailsDrawer';
import {useAuth} from '../../context/AuthContext';
import {SchoolManagement} from '../../services/schoolManagement.service';
import {StudentMangementService} from '../../services/studentMangement.service';
import {
  ClassBySectionType,
  studentPayloadType,
  studentType
} from '../../shared/types';

const {Title} = Typography;
const {Option} = Select;

// Define interface for student data
interface StudentData {
  key: string;
  firstName: string;
  lastName: string;
  studentId: string;
  email: string;
  mobile: string;
  isNew?: boolean;
}

const createNewStudent = {
  firstName: 'First Name',
  lastName: 'Last Name',
  _id: 'Student Id',
  email: 'someone@email.com',
  mobileNumber: 'Mobile No.',
  schoolCollegeId: '',
  isNew: true
};

// Helper function to get current academic year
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

const Students: React.FC = () => {
  // Sample data for the table
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [studentsData, setStudentsData] = useState<studentType[]>([
    createNewStudent
  ]);
  const [loading, setLoading] = useState<boolean>(false);
  const [createStudentLoading, setCreateStudentLoading] =
    useState<boolean>(false);
  const [currentEditingStudent, setCurrentEditingStudent] =
    useState<studentType | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>(
    getCurrentAcademicYear()
  );
  const [selectedClass, setSelectedClass] = useState<number>();
  const [selectedSection, setSelectedSection] = useState<string>();
  const [classeSections, setClasseSections] = useState<ClassBySectionType[]>(
    []
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [studentForm] = Form.useForm();
  const {currentLoggedInData} = useAuth();

  // Define columns for student table
  const columns = [
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
      render: (text: string, record: studentType) =>
        record?.isNew ? (
          <Input
            placeholder="First Name"
            bordered={false}
            style={{padding: 0}}
            disabled
          />
        ) : (
          text
        )
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName',
      key: 'lastName',
      render: (text: string, record: studentType) =>
        record?.isNew ? (
          <Input
            placeholder="Last Name"
            bordered={false}
            style={{padding: 0}}
            disabled
          />
        ) : (
          text
        )
    },
    {
      title: 'Student Id',
      dataIndex: '_id',
      key: '_id',
      render: (text: string, record: studentType) =>
        record.isNew ? (
          <Input
            placeholder="Student Id"
            bordered={false}
            style={{padding: 0}}
            disabled
          />
        ) : (
          text
        )
    },
    {
      title: 'Official Email Id',
      dataIndex: 'email',
      key: 'email',
      render: (text: string, record: studentType) =>
        record.isNew ? (
          <Input
            placeholder="someone@email.com"
            bordered={false}
            style={{padding: 0}}
            disabled
          />
        ) : (
          text
        )
    },
    {
      title: 'Mobile No.',
      dataIndex: 'mobileNumber',
      key: 'mobileNumber',
      render: (text: string, record: studentType) =>
        record.isNew ? (
          <Input
            placeholder="Mobile No."
            bordered={false}
            style={{padding: 0}}
            disabled
          />
        ) : (
          text
        )
    },
    {
      title: 'Action',
      key: 'action',
      render: (_: any, record: studentType) =>
        record.isNew ? (
          <Button
            type="primary"
            shape="circle"
            icon={<PlusCircleFilled />}
            style={{
              backgroundColor: '#52c41a',
              borderColor: '#52c41a'
            }}
            onClick={drwarerOpen}
            disabled={classeSections.length === 0}
          />
        ) : (
          <>
            <Button
              icon={<EditOutlined />}
              shape="circle"
              className="action-button"
              onClick={() => {
                handleEditStudent(record);
              }}
              disabled={!currentLoggedInData?.institute?.studentManagement}
            />
            <Popconfirm
              title={'Are you sure you want to delete student?'}
              onConfirm={() => {
                void (async () => {
                  setIsLoading(true);
                  try {
                    const response =
                      await StudentMangementService.deleteStudent(record._id);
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
                disabled={!currentLoggedInData?.institute?.studentManagement}
              />
            </Popconfirm>
          </>
        )
    }
  ];

  // Add this function before the Students component
  const downloadSampleExcel = () => {
    const link = document.createElement('a');
    link.href = '/assets/samples/student_sample.xlsx'; // Path to your file in public folder
    link.download = 'Bharat_Carbon_Student_Sample.xlsx'; // This forces download
    link.style.display = 'none'; // Hide the link
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const drwarerOpen = () => {
    setCurrentEditingStudent(null);
    setDrawerOpen(true);
    // Optionally set current teacher here if needed
  };

  const handleEditStudent = (student: studentType) => {
    setCurrentEditingStudent(student);

    // Pre-populate the form with existing student data
    studentForm.setFieldsValue({
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      mobileNumber: student.mobileNumber
    });

    setDrawerOpen(true);
  };

  // Handler for closing the drawer
  const onDrawerClose = () => {
    studentForm.resetFields();
    setCurrentEditingStudent(null);
    setDrawerOpen(false);
  };

  const handleFormSubmit = async (values: studentPayloadType) => {
    console.warn('student data:', values);
    setCreateStudentLoading(true);

    try {
      if (currentEditingStudent && !currentEditingStudent.isNew) {
        // Update existing student
        values.schoolCollegeId =
          currentLoggedInData?.institute?.schoolCollegeId;
        const response = await StudentMangementService.updateStudent(
          currentEditingStudent._id,
          values
        );

        // Update the student in the state
        setStudentsData((prevStudents) =>
          prevStudents.map((student) =>
            student._id === currentEditingStudent._id
              ? {...student, ...response.data}
              : student
          )
        );
        await message.success('Student Updated Successfully');
      } else {
        const data = {
          ...values,
          year: selectedYear,
          class: selectedClass,
          section: selectedSection,
          schoolCollegeId: currentLoggedInData?.institute?.schoolCollegeId
        };
        // Create new student
        const response = await StudentMangementService.createStudent(data);
        setStudentsData((prevStudents) => [response.data, ...prevStudents]);
        await message.success('Student Created Successfully');
      }
    } catch (error: any) {
      console.error('Error saving student:', error);
      void message.error({
        content: `Error saving student: ${error?.message || 'Unknown error'}`,
        duration: 3 // Auto dismiss after 3 seconds
      });
    } finally {
      setCreateStudentLoading(false);
      onDrawerClose();
    }
  };

  const handleClassChange = (value: number) => {
    console.warn(`Selected class: ${value}`);
    setStudentsData([createNewStudent]);
    setSelectedClass(value);
    // Find the sections for the selected class and set the first one
    const selectedClassData = classeSections.find(
      (item) => item.class === value
    );
    if (selectedClassData && selectedClassData.sections.length > 0) {
      setSelectedSection(selectedClassData.sections[0]);
    }
  };

  const fetchClassAndSection = async () => {
    setLoading(true);
    // const data = {
    //   year: selectedYear,
    //   class: selectedClass,
    //   section: selectedSection
    // };
    try {
      // Fetch students data from the API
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
    <div>
      <>
        <Card bordered={false}>
          {/* Header row with title and date selector */}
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
                    console.warn(`Selected academic year: ${academicYear}`);
                  } else {
                    setStudentsData([createNewStudent]);
                    setSelectedYear(getCurrentAcademicYear());
                  }
                }}
              />
            </Col>
          </Row>
          <Divider></Divider>
          {/* Subheader with title and selectors */}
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
                    console.warn(`Selected value: ${value}`);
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

          {/* Table component */}
          <Table
            columns={columns}
            dataSource={studentsData}
            loading={loading}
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
        <StudentDetailsDrawer
          visible={drawerOpen}
          onClose={onDrawerClose}
          form={studentForm}
          loading={createStudentLoading}
          currentEditingStudent={currentEditingStudent}
          onSubmit={() => {
            void handleFormSubmit(studentForm.getFieldsValue());
          }}
          // onAssign={handleAssign}
          // currentTeacher="Amit Kumar"
        />
      </>
    </div>
  );
};

export default Students;
