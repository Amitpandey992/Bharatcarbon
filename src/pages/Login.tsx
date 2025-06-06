/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  LoadingOutlined
} from '@ant-design/icons';
import {Form, Input, Button, Typography, Layout, Row, Col} from 'antd';
import React, {useState} from 'react';

import environmentLogo from '../assets/icons/enviornment-login.svg';
import quotes from '../assets/icons/quotes.svg';
import logo from '../assets/LOGO.png';
import {useAuth} from '../context/AuthContext';
import {useMessageContext} from '../context/MessageContext';

const {Content} = Layout;
const {Title, Text} = Typography;

const Login: React.FC = () => {
  const [form] = Form.useForm();
  const {login, user} = useAuth();
  const messageApi = useMessageContext();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function onFinish(values: any) {
    setIsLoading(true);
    try {
      const {email, password} = values;
      await login(email, password);
      const loggedInUser = user;
      console.warn(loggedInUser?.role_id);
      setIsLoading(false);
    } catch (error) {
      console.error('login error:', error);
      setIsLoading(false);
      await messageApi.open({
        type: 'error',
        content: 'Invalid email or password'
      });
      form.setFields([
        {
          name: 'email',
          errors: ['Invalid email or password']
        },
        {
          name: 'password',
          errors: ['Invalid email or password']
        }
      ]);
    }
  }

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
                Login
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
                  label="Email address"
                  name="email"
                  rules={[
                    {required: true, message: 'Please input your email!'}
                  ]}
                  className="form-item"
                  normalize={(value) => value?.trim()}
                >
                  <Input className="input-field" />
                </Form.Item>

                <Form.Item
                  label="Password"
                  name="password"
                  rules={[
                    {required: true, message: 'Please input your password!'}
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
                  >
                    {isLoading ? <LoadingOutlined /> : 'Login'}
                  </Button>
                </Form.Item>
              </Form>
            </div>
          </Col>

          <Col xs={24} md={12} className="illustration-section">
            <div className="quote-container">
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

export default Login;
