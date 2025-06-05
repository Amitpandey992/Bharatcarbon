import {
  CheckCircleFilled,
  ArrowRightOutlined,
  LoadingOutlined
} from '@ant-design/icons';
import {
  Form,
  Input,
  Select,
  Button,
  DatePicker,
  Card,
  Row,
  Col,
  Typography,
  Divider
} from 'antd';
import dayjs from 'dayjs';
import React, {useState} from 'react';

import {useMessageContext} from '../../context/MessageContext';
import {AuthService} from '../../services/auth.service';

const {Title} = Typography;
const {Option} = Select;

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

const CreateSchool: React.FC = () => {
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const messageApi = useMessageContext();
  const [selectedYear, setSelectedYear] = useState<string>(
    getCurrentAcademicYear()
  );

  const onFinish = async (values: any) => {
    setIsLoading(true);
    try {
      const {
        institutionName,
        institutionType,
        branchName,
        branchCode,
        address,
        email,
        phoneNumber
      } = values;

      const payload = {
        institutionName,
        institutionType,
        branchName,
        branchCode,
        address,
        officialEmailId: email,
        mobileNumber: phoneNumber
      };

      const response = await AuthService.createSchool(payload, selectedYear);
      if (response.status === 'success') {
        setIsLoading(false);
        form.resetFields();
        await messageApi.open({
          type: 'success',
          content: 'School created successfully!'
        });
      } else {
        console.error('Error creating School:', response.message);
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Error creating School:', error);
      setIsLoading(false);
      await messageApi.open({
        type: 'error',
        content: 'School creation failed!'
      });
    }
  };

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

  return (
    <div style={{maxWidth: '100%', margin: '0 ', padding: '5px'}}>
      <Card bordered={false} style={{backgroundColor: '#FFFFFF'}}>
        <Row
          justify="space-between"
          align="middle"
          style={{marginBottom: '24px'}}
        >
          <Col>
            <Title level={4} style={{margin: 0, color: '#282A3A'}}>
              Create Institute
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

        <Form
          form={form}
          layout="vertical"
          onFinish={(value) => {
            void onFinish(value);
          }}
        >
          <Form.Item
            name="institutionName"
            label="Institution Name"
            rules={[{required: true, message: 'Please enter institution name'}]}
            className="input-item"
          >
            <Input
              placeholder="Enter institution name"
              style={{height: '48px'}}
              suffix={<CheckCircleFilled style={{color: '#52c41a'}} />}
            />
          </Form.Item>

          <Form.Item
            name="institutionType"
            label="Institution Type"
            rules={[
              {required: true, message: 'Please select institution type'}
            ]}
            className="input-item"
          >
            <Select
              style={{height: '48px'}}
              placeholder="Select institution type"
              suffixIcon={<ArrowRightOutlined rotate={90} />}
            >
              <Option value="School">School</Option>
              <Option value="College">College</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="branchName"
            label="Branch Name"
            rules={[{required: true, message: 'Please enter branch name'}]}
            className="input-item"
          >
            <Input placeholder="Enter branch name" style={{height: '48px'}} />
          </Form.Item>

          <Form.Item
            name="branchCode"
            label="Branch Code (Optional)"
            className="input-item"
          >
            <Input placeholder="Enter branch code" style={{height: '48px'}} />
          </Form.Item>

          <Form.Item
            name="address"
            label="Address (Optional)"
            className="input-item"
          >
            <Input
              placeholder="Enter address"
              style={{height: '48px'}}
              // suffix={<CheckCircleFilled style={{color: '#52c41a'}} />}
            />
          </Form.Item>

          <Form.Item
            name="email"
            label="Official Email Id"
            rules={[
              {required: true, message: 'Please enter email'},
              {type: 'email', message: 'Please enter a valid email'}
            ]}
            className="input-item"
          >
            <Input
              style={{height: '48px'}}
              placeholder="Enter official email"
              // suffix={<CheckCircleFilled style={{color: '#52c41a'}} />}
            />
          </Form.Item>

          <Form.Item label="Mobile Number" className="input-item">
            <Row align="middle">
              <Col>
                <Form.Item name="phoneCountryCode" noStyle>
                  <Input
                    defaultValue="+91"
                    style={{
                      background: '#F3F4F8',
                      width: '54px',
                      height: '47px',
                      borderRadius: '4px'
                    }}
                  />
                </Form.Item>
              </Col>
              <Col flex="auto">
                <Form.Item
                  name="phoneNumber"
                  noStyle
                  rules={[
                    {required: true, message: 'Please enter mobile number'}
                  ]}
                >
                  <Input
                    placeholder="Enter mobile number"
                    style={{
                      height: '47px'
                    }}
                    suffix={
                      <CheckCircleFilled
                        style={{
                          color: '#52c41a',
                          fontSize: '16px'
                        }}
                      />
                    }
                  />
                </Form.Item>
              </Col>
            </Row>
          </Form.Item>

          <Form.Item
            style={{
              marginTop: '24px',
              textAlign: 'right',
              marginBottom: '16px'
            }}
          >
            <Button
              type="primary"
              htmlType="submit"
              style={{
                backgroundColor: '#9496A1',
                borderRadius: '4px',
                width: '174px',
                height: '44px'
              }}
              disabled={isLoading}
            >
              {isLoading ? (
                <LoadingOutlined />
              ) : (
                <>
                  Add Details <ArrowRightOutlined />
                </>
              )}
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default CreateSchool;
