/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  LoadingOutlined
} from '@ant-design/icons';
import {Form, Input, Button, Typography, Layout, Row, Col} from 'antd';
import React, {useState} from 'react';
// import {useNavigate} from 'react-router-dom';

import environmentLogo from '../assets/icons/enviornment-login.svg';
import quotes from '../assets/icons/quotes.svg';
import logo from '../assets/LOGO.png';
import {useAuth} from '../context/AuthContext';
import {useMessageContext} from '../context/MessageContext';

const {Content} = Layout;
const {Title, Text} = Typography;

const Login: React.FC = () => {
  // states
  const [form] = Form.useForm();
  const {login, user} = useAuth();
  const messageApi = useMessageContext();
  // const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const currentLoggedInData = JSON.parse(
    localStorage.getItem('currentLoggedInData') ?? '{}'
  );

  // console.warn(currentLoggedInData.passwordUpdated);

  async function onFinish(values: any) {
    setIsLoading(true);
    try {
      const {email, password} = values;
      await login(email, password);
      const loggedInUser = user;
      console.warn(loggedInUser?.role_id);
      setIsLoading(false);
      if (currentLoggedInData.passwordUpdated || loggedInUser?.role_id === 1) {
        // if (currentLoggedInData.passwordUpdated || loggedInUser?.role_id === 1) {
        //   navigate('/');
        // } else {
        //   navigate('/setnewpassword');
        //   await messageApi.open({
        //     type: 'info',
        //     content: 'A password sent to your email'
        //   });
        // }
      }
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
      form.resetFields();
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
                  <Input
                    className="input-field"
                    // value={email}
                    // onChange={(e) => setEmail(e.target.value)}
                  />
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
                    // value={password}
                    // onChange={(e) => setPassword(e.target.value)}
                  />
                </Form.Item>

                <Form.Item className="form-item">
                  <Button
                    type="primary"
                    htmlType="submit"
                    className="login-button"
                    disabled={isLoading}
                  >
                    {isLoading ? <LoadingOutlined /> : 'Login'}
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

export default Login;
