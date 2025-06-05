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
  Divider,
  Spin
} from 'antd';
import dayjs from 'dayjs';
import React, {useEffect, useState} from 'react';

import {useAuth} from '../../context/AuthContext';
import {useMessageContext} from '../../context/MessageContext';
import {CollegeManagementService} from '../../services/collegeManagement.service';
import {InstituteResponse} from '../../shared/types';

const {Title} = Typography;
const {Option} = Select;

const CollegeInfo: React.FC = () => {
  // states
  const [form] = Form.useForm();
  const {user} = useAuth();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messageApi = useMessageContext();
  const [instituteInfo, setInstituteInfo] = useState<InstituteResponse | null>(
    null
  );

  const onFinish = async (values: any) => {
    setIsLoading(true);

    const {branchName, branchCode, address, password} = values;
    const data = {
      id: user._id,
      branchName,
      branchCode,
      address,
      password
    };
    try {
      const response = await CollegeManagementService.updateDepartment(data);
      console.warn(response);
      if (response.status === 'success') {
        setIsLoading(false);
        await messageApi.open({
          type: 'success',
          content: 'Details updated!'
        });
      }
    } catch (error) {
      console.error('error during details updation', error);
      setIsLoading(false);
      await messageApi.open({
        type: 'error',
        content: 'Error while updating details'
      });
    }
  };

  async function fetchInstituteInfo() {
    setIsLoading(true);
    try {
      const response = await CollegeManagementService.getDepartmentInfo(
        user._id
      );
      if (response.status === 'success') {
        setInstituteInfo(response.data);
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      await messageApi.open({
        type: 'error',
        content: 'Error fetching Institute Information'
      });
    }
  }

  const getDefaultYear = () => {
    if (instituteInfo?.year) {
      // Extract the first year from "2025 - 2026" format
      const yearString = instituteInfo.year.split(' - ')[0];

      return dayjs().year(parseInt(yearString));
    }

    return dayjs(); // fallback to current year
  };

  useEffect(() => {
    void fetchInstituteInfo();
  }, []);

  console.warn(instituteInfo);

  if (isLoading) {
    return (
      <div
        style={{
          height: '80vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <Card bordered={false}>
          <Row justify="center" align="middle">
            <Spin
              indicator={
                <LoadingOutlined
                  style={{fontSize: 24, color: 'lightgreen'}}
                  spin
                />
              }
            />
          </Row>
        </Card>
      </div>
    );
  }

  console.warn('instituteInfo', instituteInfo?.year.split('-')[0]);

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
              Institution Info
            </Title>
          </Col>
          <Col>
            <DatePicker
              picker="year"
              defaultValue={getDefaultYear()}
              placeholder="2025 - 26"
              style={{width: '153px', backgroundColor: '#F3F4F8'}}
              className="custom-datepicker"
              disabled
            />
          </Col>
        </Row>
        <Divider></Divider>

        <Form
          form={form}
          layout="vertical"
          initialValues={instituteInfo ?? {}}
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
              disabled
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
              disabled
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
            name="officialEmailId"
            label="Official Email Id"
            rules={[
              {required: true, message: 'Please enter email'},
              {type: 'email', message: 'Please enter a valid email'}
            ]}
            className="input-item"
            normalize={(value) => value?.trim()}
          >
            <Input
              style={{height: '48px'}}
              placeholder="Enter official email"
              disabled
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
                    disabled
                  />
                </Form.Item>
              </Col>
              <Col flex="auto">
                <Form.Item
                  name="mobileNumber"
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
                    disabled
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
                  Update Details <ArrowRightOutlined />
                </>
              )}
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default CollegeInfo;
