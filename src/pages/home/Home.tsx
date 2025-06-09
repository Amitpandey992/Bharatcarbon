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

import {ReactComponent as CheckTick} from './../../assets/icons/bxs-check-circle.svg';
const {Header, Content} = Layout;
const {Title, Text} = Typography;

interface ActionCardProps {
  title: string;
  description: React.ReactNode;
  buttonText: string;
  icon: React.ReactNode;
}

interface ActionCardPropsForSecondCarousel {
  title: string;
  titleDetails: string;
  icon: React.ReactNode;
}

const ActionCard: React.FC<ActionCardProps> = ({
  title,
  description,
  buttonText,
  icon
}) => (
  <Card
    bodyStyle={{
      padding: '0.5rem 0rem 0.5rem 0rem',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}
    className="action-card"
  >
    <div
      style={{marginBottom: '1.1vw', paddingInline: '0.5rem'}}
      className="action-card-title-div"
    >
      <Title
        level={4}
        className="action-card-title"
        style={{whiteSpace: 'nowrap'}}
      >
        {title}
      </Title>
      <div>{<CheckTick />}</div>
    </div>
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
      {icon}
      <Text className="title-description">{description}</Text>
    </div>
    <div style={{marginTop: '1.1vw'}}>
      <Button type="primary" className="carousel-inner-btn" block>
        {buttonText}
      </Button>
    </div>
  </Card>
);

const ActionCardForSecondCarousel: React.FC<
  ActionCardPropsForSecondCarousel
> = ({title, titleDetails, icon}) => (
  <Card
    className="action-card"
    bodyStyle={{
      padding: '0.5rem 0rem 0.5rem 0rem',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}
  >
    <div className="action-card-title-div">
      {' '}
      <Title level={4} className="action-card-title">
        {title}
      </Title>
      <Title level={4} className="action-card-title-number">
        {titleDetails}
      </Title>
    </div>
    <div className="action-card-icon-container">{icon}</div>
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

        <div className="content-overlay-div">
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
              <Text className="header-title">Sustainability Profile</Text>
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
            <div className="divider-div" />
            <Space align="center" style={{marginTop: '0.556vw'}}>
              <EnvironmentOutlined />
              <Text className="institute-name-title">
                {instituteInfo.address}
              </Text>
              <img
                src={inFlag}
                alt=""
                style={{width: '1.39vw', marginLeft: '0.28vw'}}
              />
              <Text className="country-title">India</Text>
            </Space>
            <div className="divider-div" />
          </Col>
        </div>
        <Divider style={{margin: '1.11vw 0 0 0'}} />
      </Header>
      <Content style={{padding: '1.67vw'}}>
        <div style={{position: 'relative'}}>
          <div className="main-title-div">
            <Title level={3} style={{marginTop: 15}}>
              Get Started
            </Title>
            <Space>
              <Button
                icon={<LeftOutlined />}
                onClick={handlePrev}
                shape="circle"
                type="text"
                className="action-btn-classes"
              />
              <Button
                icon={<RightOutlined />}
                onClick={handleNext}
                shape="circle"
                type="text"
                className="action-btn-classes"
              />
            </Space>
          </div>

          <Carousel
            style={{marginBottom: '2rem'}}
            ref={carouselRef}
            dots={false}
            slidesToShow={3}
            slidesToScroll={1}
          >
            <div className="carousel-div">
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
                    className="carousel-images"
                  />
                }
              />
            </div>
            <div className="carousel-div">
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
                    className="carousel-images"
                  />
                }
              />
            </div>
            <div className="carousel-div">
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
                    className="carousel-images"
                  />
                }
              />
            </div>
            <div className="carousel-div">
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
                    className="carousel-images"
                  />
                }
              />
            </div>
          </Carousel>

          {/* Eco club */}
          <Carousel
            ref={carouselRef}
            dots={false}
            slidesToShow={3}
            slidesToScroll={1}
          >
            <div className="carousel-div">
              <ActionCardForSecondCarousel
                title="Number of Classes"
                titleDetails="20"
                icon={
                  <img
                    src={instituteInfoIcon}
                    alt="Institute Info"
                    className="img-second-carousel"
                  />
                }
              />
            </div>
            <div className="carousel-div">
              <ActionCardForSecondCarousel
                title="Number of Teachers"
                titleDetails="40"
                icon={
                  <img
                    src={addClasses}
                    alt="Institute Info"
                    className="img-second-carousel"
                  />
                }
              />
            </div>
            <div className="carousel-div">
              <ActionCardForSecondCarousel
                title="Number of Students"
                titleDetails="2000"
                icon={
                  <img
                    src={addPermission}
                    alt="add permission"
                    className="img-second-carousel"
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
