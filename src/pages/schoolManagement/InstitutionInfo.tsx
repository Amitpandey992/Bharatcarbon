import {ArrowRightOutlined, LoadingOutlined} from '@ant-design/icons';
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
import {SchoolManagement} from '../../services/schoolManagement.service';
import {InstituteResponse} from '../../shared/types';

import {ReactComponent as CircleCheck} from './../../assets/icons/Circle_Check.svg';

const {Title} = Typography;
const {Option} = Select;

const InstitutionInfo: React.FC = () => {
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
      const response = await SchoolManagement.updateSchoolInfo(data);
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

  async function fetchInstituteInfo(id: string) {
    setIsLoading(true);
    try {
      const response = await SchoolManagement.getInstituteInfo(id);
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
    void fetchInstituteInfo(user._id);
  }, [user._id]);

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

  return (
    <div className="school-institute-container">
      <Card bordered={false}>
        <Row
          justify="space-between"
          align="middle"
          style={{marginBottom: '24px'}}
        >
          <Col>
            <Title level={4} className="school-institute-title">
              Institution Info
            </Title>
          </Col>
          <Col>
            <DatePicker
              picker="year"
              defaultValue={getDefaultYear()}
              placeholder="2025 - 26"
              className="custom-datepicker"
              disabled
            />
          </Col>
        </Row>
        <Divider className="school-institute-divider"></Divider>

        <Form
          form={form}
          layout="vertical"
          initialValues={instituteInfo ?? {}}
          onFinish={(value) => {
            void onFinish(value);
          }}
          requiredMark={false}
        >
          <Form.Item
            name="institutionName"
            label="Institution Name"
            rules={[{required: true, message: 'Please enter institution name'}]}
            className="input-item"
          >
            <Input
              placeholder="Enter institution name"
              className="school-institute-input"
              suffix={<CircleCheck style={{color: '#52c41a'}} />}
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
              className="school-institute-input"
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
            <Input
              placeholder="Enter branch name"
              className="school-institute-input"
            />
          </Form.Item>

          <Form.Item
            name="branchCode"
            label="Branch Code (Optional)"
            className="input-item"
          >
            <Input
              placeholder="Enter branch code"
              className="school-institute-input"
            />
          </Form.Item>

          <Form.Item
            name="address"
            label="Address (Optional)"
            className="input-item"
          >
            <Input
              placeholder="Enter address"
              className="school-institute-input"
              suffix={<CircleCheck style={{color: '#52c41a'}} />}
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
              className="school-institute-input"
              placeholder="Enter official email"
              disabled
              suffix={<CircleCheck style={{color: '#52c41a'}} />}
            />
          </Form.Item>

          <Form.Item label="Mobile Number" className="input-item">
            <Row align="middle">
              <Col>
                <Form.Item name="phoneCountryCode" noStyle>
                  <Input
                    defaultValue="+91"
                    className="school-institute-country-code"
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
                      <CircleCheck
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

          <Form.Item className="school-institute-form-item">
            <Button
              type="primary"
              htmlType="submit"
              disabled={isLoading}
              className="school-institute-submit-btn"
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

export default InstitutionInfo;
