import {
  EnvironmentOutlined,
  SettingOutlined,
  LeftOutlined,
  RightOutlined
} from '@ant-design/icons';
import {
  Card,
  Typography,
  Button,
  Layout,
  Space,
  Row,
  Col,
  Carousel,
  Divider
} from 'antd';
import React from 'react';

import addClasses from '../../assets/addclasses.png';
import addPermission from '../../assets/addpermission.png';
import addStudent from '../../assets/addstudent.png';
import sustainabilityBg from '../../assets/homeimage.jpg';
import inFlag from '../../assets/icons/IN.svg';
import instituteInfoIcon from '../../assets/institutioninfo.png';
import {InstituteResponse} from '../../shared/types';
const {Header, Content} = Layout;
const {Title, Text} = Typography;

interface ActionCardProps {
  title: string;
  description: React.ReactNode;
  buttonText: string;
  icon: React.ReactNode;
}

const ActionCard: React.FC<ActionCardProps> = ({
  title,
  description,
  buttonText,
  icon
}) => (
  <Card
    className="action-card"
    bodyStyle={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      padding: '1.7vw'
    }}
  >
    <div style={{marginBottom: '1.1vw'}}>
      {' '}
      <Title
        level={4}
        style={{
          color: '#404252',
          fontWeight: 700,
          fontSize: '1.4vw',
          lineHeight: '120%',
          letterSpacing: '0%'
        }}
      >
        {title}
      </Title>
    </div>
    <div style={{flex: 1}}>
      {icon}
      <Text
        style={{
          color: '#000000',
          fontWeight: '500',
          fontSize: '0.83vw',
          lineHeight: '120%',
          letterSpacing: '0%',
          textAlign: 'center'
        }}
      >
        {description}
      </Text>
    </div>
    <Button
      type="primary"
      style={{
        background: '#719A5D',
        borderColor: '#719A5D'
      }}
    >
      {buttonText}
    </Button>
  </Card>
);

const Home: React.FC = () => {
  const carouselRef = React.useRef<any>(null);
  const instituteInfo: InstituteResponse = JSON.parse(
    localStorage.getItem('currentLoggedInData') ?? '{}'
  );

  const handlePrev = () => {
    carouselRef.current?.prev();
  };

  const handleNext = () => {
    carouselRef.current?.next();
  };

  return (
    <Layout className="home-container-layout">
      <Header className="home-header">
        {/* Left illustration */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            bottom: 0,
            top: 0,
            width: '24.3vw',
            backgroundImage: `url(${sustainabilityBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'left center',
            backgroundRepeat: 'no-repeat',
            opacity: 1,
            zIndex: 0
          }}
        />

        {/* Right illustration */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            top: 0,
            width: '24.3vw',
            backgroundImage: `url(${sustainabilityBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'right center',
            backgroundRepeat: 'no-repeat',
            opacity: 1,
            zIndex: 0
          }}
        />

        {/* Content overlay */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 1
          }}
        >
          <Col
            span={15}
            style={{
              background: '#FFFFFF',
              marginTop: '2.6vw',
              padding: '1.04vw',
              marginBottom: '-2.6vw'
            }}
          >
            <div style={{marginBottom: '0.94vw'}}>
              <Row justify="end" style={{float: 'right'}}>
                <Button
                  type="text"
                  icon={<SettingOutlined />}
                  shape="circle"
                  size="large"
                />
              </Row>
              <Text
                style={{
                  color: '#000000',
                  marginTop: '0.7vw',
                  fontWeight: 500,
                  fontSize: '1.1vw',
                  lineHeight: '120%',
                  letterSpacing: '0%'
                }}
              >
                Sustainability Profile
              </Text>
              <Title
                level={2}
                style={{
                  margin: 0,
                  color: '#282A3A',
                  fontWeight: 700,
                  fontSize: '2.8vw',
                  lineHeight: '120%',
                  letterSpacing: '0%'
                }}
              >
                {instituteInfo.institutionName}
              </Title>
            </div>
            <div
              style={{
                height: '0.069vw',
                width: '100%',
                backgroundColor: '#BBBDC4',
                marginRight: '0.833vw',
                marginTop: '0.069vw'
              }}
            />
            <Space align="center" style={{marginTop: '0.556vw'}}>
              <EnvironmentOutlined />
              <Text
                style={{
                  fontWeight: 400,
                  fontSize: '1.1vw',
                  lineHeight: '120%',
                  letterSpacing: '0%',
                  color: '#404252'
                }}
              >
                {instituteInfo.address}
                {/* 304, Church Street, Pune */}
              </Text>
              <img
                src={inFlag}
                alt=""
                style={{width: '1.39vw', marginLeft: '0.28vw'}}
              />
              <Text
                style={{
                  color: '#000000',
                  fontWeight: 500,
                  fontSize: '1.11vw',

                  lineHeight: '120%',
                  letterSpacing: '0%'
                }}
              >
                India
              </Text>
            </Space>
            <div
              style={{
                height: '0.069vw',
                width: '100%',
                backgroundColor: '#BBBDC4',
                marginRight: '0.833vw',
                marginTop: '0.069vw'
              }}
            />
          </Col>
        </div>
        <Divider style={{margin: '1.11vw 0 0 0'}} />
      </Header>
      <Content style={{padding: '1.67vw'}}>
        <div style={{position: 'relative'}}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.11vw'
            }}
          >
            <Title level={3} style={{marginTop: 15}}>
              Get Started
            </Title>
            <Space>
              <Button
                icon={<LeftOutlined />}
                onClick={handlePrev}
                shape="circle"
                type="text"
              />
              <Button
                icon={<RightOutlined />}
                onClick={handleNext}
                shape="circle"
                type="text"
              />
            </Space>
          </div>

          <Carousel
            ref={carouselRef}
            dots={false}
            slidesToShow={3}
            slidesToScroll={1}
          >
            <div style={{padding: '0.55vw', backgroundColor: '#F3F4F8'}}>
              <ActionCard
                title="Institute Info"
                description={
                  <p style={{textAlign: 'center', marginTop: '2.08vw'}}>
                    An integral Part of your company significantly contributes
                    to emission accounting
                  </p>
                }
                buttonText="Add Info"
                icon={
                  <img
                    src={instituteInfoIcon}
                    alt="Institute Info"
                    style={{width: '12.2vw', height: '7.1vw', margin: 'auto'}}
                  />
                }
              />
            </div>
            <div style={{padding: '0.56vw'}}>
              <ActionCard
                title="Add Classes"
                description={
                  <p style={{textAlign: 'center', marginTop: '2.08vw'}}>
                    Business details are significant to derive your intensity
                    metrics
                  </p>
                }
                buttonText="Add Classes"
                icon={
                  <img
                    src={addClasses}
                    alt="Institute Info"
                    style={{width: '12.22vw', height: '7.08vw', margin: 'auto'}}
                  />
                }
              />
            </div>
            <div style={{padding: '0.56vw'}}>
              <ActionCard
                title="Add Permissions"
                description={
                  <p style={{textAlign: 'center', marginTop: '2.08vw'}}>
                    Comprehensive emission data can be achieved by providing
                    detailed facility information
                  </p>
                }
                buttonText="Add Permissions"
                icon={
                  <img
                    src={addPermission}
                    alt="add permission"
                    style={{width: '12.22vw', height: '7.08vw', margin: 'auto'}}
                  />
                }
              />
            </div>
            <div style={{padding: '8px'}}>
              <ActionCard
                title="Add Students"
                description={
                  <p style={{textAlign: 'center', marginTop: '2.08vw'}}>
                    Holding details are essential for BRSR compliance and Scope
                    3 emissions accounting
                  </p>
                }
                buttonText="Add Students"
                icon={
                  <img
                    src={addStudent}
                    alt="Add Students"
                    style={{width: '12.22vw', height: '7.08vw', margin: 'auto'}}
                  />
                }
              />
            </div>
          </Carousel>
        </div>
      </Content>
    </Layout>
  );
};

export default Home;
