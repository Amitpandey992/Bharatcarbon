/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  LoadingOutlined
} from '@ant-design/icons';
import {Form, Input, Button, Typography, Layout, Row, Col} from 'antd';
import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';

import environmentLogo from '../assets/icons/enviornment-login.svg';
import quotes from '../assets/icons/quotes.svg';
import logo from '../assets/LOGO.png';
import {useAuth} from '../context/AuthContext';
import {useMessageContext} from '../context/MessageContext';
import {ResetPasswordService} from '../services/resetPassword.service';

const {Content} = Layout;
const {Title, Text} = Typography;

const SetNewPassword: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const messageApi = useMessageContext();
  const {user, setIsAuthenticated} = useAuth();

  const onFinish = async (values: any) => {
    console.warn(values);
    setIsLoading(true);
    const {newPassword, reEnterPassword} = values;

    if (newPassword !== reEnterPassword) {
      setIsLoading(false);
      await messageApi.open({
        type: 'error',
        content: 'New password and confirm password do not match.'
      });

      return;
    }

    try {
      const response = await ResetPasswordService.resetPassword(
        user._id,
        newPassword
      );

      console.warn('response', response);
      if (response.status === 'success') {
        form.resetFields();
        setIsLoading(false);
        setIsAuthenticated(false);
        localStorage.clear();
        await messageApi.open({
          type: 'success',
          content: 'Password Changed Successfully.'
        });
        navigate('/home');
      } else {
        setIsLoading(false);
        await messageApi.open({
          type: 'error',
          content: 'Failed to change password.'
        });
      }
    } catch (error: any) {
      setIsLoading(false);
      await messageApi.open({
        type: 'error',
        content: error.message
      });
    }
  };

  return (
    <Layout className="layout">
      <Content className="content">
        <Row className="login-logo-main-container">
          <Col xs={24} md={12} className="login-section">
            <div className="login-logo-container">
              <img src={logo} alt="Bharat Carbon Logo" className="login-logo" />
            </div>

            <div className="login-form-container">
              <Title level={2} className="login-title">
                Set New Password
              </Title>

              <Form
                form={form}
                layout="vertical"
                className="login-form"
                requiredMark={false}
                onFinish={(value: any) => {
                  void onFinish(value);
                }}
              >
                <Form.Item
                  label="New Password"
                  name="newPassword"
                  rules={[
                    {required: true, message: 'Please enter new password'}
                  ]}
                  className="form-item"
                >
                  <Input.Password
                    className="input-field"
                    iconRender={(visible) =>
                      visible ? (
                        <EyeTwoTone className="eye" />
                      ) : (
                        <EyeInvisibleOutlined />
                      )
                    }
                  />
                </Form.Item>

                <Form.Item
                  label="Re-enter Password"
                  name="reEnterPassword"
                  rules={[
                    {required: true, message: 'Please re-enter new password'}
                  ]}
                  className="form-item"
                >
                  <Input.Password
                    className="input-field"
                    iconRender={(visible) =>
                      visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                    }
                  />
                </Form.Item>

                <Form.Item className="form-item">
                  <Button
                    type="primary"
                    htmlType="submit"
                    className="login-button"
                    block
                  >
                    {isLoading ? <LoadingOutlined /> : 'Save & Continue'}
                  </Button>
                </Form.Item>
              </Form>
            </div>
          </Col>

          <Col xs={24} md={12} className="illustration-section">
            <div className="quote-container">
              {/* <Text className="quote-marks">&ldquo; &rdquo;</Text> */}
              <img src={quotes} alt="" />
              <Text className="quote-text">
                Your path to a cleaner and greener world starts here!
              </Text>
            </div>

            <div className="illustration-container">
              <img
                src={environmentLogo}
                alt="Green World Illustration"
                className="illustration"
              />
            </div>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
};

export default SetNewPassword;
