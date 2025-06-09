/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  UserOutlined,
  TrophyOutlined,
  LineChartOutlined,
  SearchOutlined,
  MoreOutlined,
  ArrowUpOutlined
} from '@ant-design/icons';
import {
  Card,
  Row,
  Col,
  Typography,
  Space,
  Input,
  Select,
  Table,
  DatePicker,
  Tag,
  Button,
  Checkbox
} from 'antd';
import type {ColumnsType} from 'antd/es/table';
import React, {useState} from 'react';

import StudentDetailsDrawer from '../../components/Drawer/StudentDetailsDrawer';

import {ReactComponent as Bookmark} from './../../assets/icons/bxs-bookmark-star.svg';
import {ReactComponent as Chart} from './../../assets/icons/bxs-chart.svg';
import {ReactComponent as UserIcon} from './../../assets/icons/bxs-user.svg';

const {Title, Text} = Typography;
const {Option} = Select;

interface StudentData {
  key: string;
  id: string;
  name: string;
  emissions: string;
  challengesTaken: number;
  rewardPoints: number;
}

const Overview: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [classFilter, setClassFilter] = useState<string>('All Classes');
  const [responseFilter, setResponseFilter] = useState<string>('All');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleMoreInfoClick = () => {
    setDrawerOpen(true);
  };

  const onDrawerClose = () => {
    setDrawerOpen(false);
  };

  const studentsData: StudentData[] = [
    {
      key: '1',
      id: 'DPS0342',
      name: 'Shantanu K',
      emissions: '0.054 tCO2e',
      challengesTaken: 6,
      rewardPoints: 530
    },
    {
      key: '2',
      id: 'DPS0345',
      name: 'Karthik B',
      emissions: '0.054 tCO2e',
      challengesTaken: 6,
      rewardPoints: 530
    }
  ];

  const columns: ColumnsType<StudentData> = [
    {
      title: (
        <div style={{display: 'flex', alignItems: 'center'}}>
          <Checkbox style={{marginRight: 8}} />
          <span>S.No.</span>
        </div>
      ),
      dataIndex: 'key',
      key: 'sno',
      width: 100,
      render: (_, record) => (
        <div style={{display: 'flex', alignItems: 'center'}}>
          <Checkbox style={{marginRight: 8}} />
          {record.key}
        </div>
      )
    },
    {
      title: 'Student Name & Id',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <span>
          {text} - {record.id}
        </span>
      )
    },
    {
      title: 'Total Emissions',
      dataIndex: 'emissions',
      key: 'emissions',
      render: (text) => (
        <span>
          {text} <ArrowUpOutlined style={{color: 'red'}} />
        </span>
      )
    },
    {
      title: 'Total Challenges Taken',
      dataIndex: 'challengesTaken',
      key: 'challengesTaken',
      render: (value) => (
        <Tag color="green" style={{borderRadius: '16px', padding: '0 12px'}}>
          {String(value).padStart(2, '0')}
        </Tag>
      )
    },
    {
      title: 'Reward Points Earned',
      dataIndex: 'rewardPoints',
      key: 'rewardPoints',
      render: (value) => (
        <Tag color="cyan" style={{borderRadius: '16px', padding: '0 12px'}}>
          {value}
        </Tag>
      )
    },
    {
      title: 'More Info',
      key: 'action',
      width: 100,
      render: () => (
        <Button
          type="text"
          icon={<MoreOutlined />}
          size="large"
          style={{display: 'flex', justifyContent: 'center'}}
          onClick={handleMoreInfoClick}
        />
      )
    }
  ];

  return (
    <Card>
      <Card bordered={false} style={{marginBottom: '24px'}}>
        <Row
          justify="space-between"
          align="middle"
          style={{marginBottom: '24px'}}
        >
          <Col>
            <Title level={4} style={{margin: 0}}>
              Student Overview
            </Title>
          </Col>
          <Col>
            <DatePicker
              picker="year"
              defaultValue={null}
              placeholder="2025 - 26"
              style={{width: '120px'}}
            />
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={8}>
            <Card
              style={{
                background: '#e67e22',
                color: 'white',
                borderRadius: '8px'
              }}
              bodyStyle={{padding: '24px'}}
            >
              <Row justify="space-between" align="middle">
                <Col>
                  <Text style={{color: 'white', fontSize: 16}}>
                    Total Students
                  </Text>
                  <Title level={2} style={{margin: 0, color: 'white'}}>
                    2000
                  </Title>
                </Col>
                <Col>
                  <UserIcon />
                </Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} sm={8}>
            <Card
              style={{
                background: '#27ae60',
                color: 'white',
                borderRadius: '8px'
              }}
              bodyStyle={{padding: '24px'}}
            >
              <Row justify="space-between" align="middle">
                <Col>
                  <Text style={{color: 'white'}}>Students Above Benchmark</Text>
                  <Title level={2} style={{margin: 0, color: 'white'}}>
                    350
                  </Title>
                </Col>
                <Col>
                  <Bookmark />
                </Col>
              </Row>
            </Card>
          </Col>

          <Col xs={24} sm={8}>
            <Card
              style={{
                background: '#d4ac0d',
                color: 'white',
                borderRadius: '8px'
              }}
              bodyStyle={{padding: '24px'}}
            >
              <Row justify="space-between" align="middle">
                <Col>
                  <Text style={{color: 'white'}}>Response Rate</Text>{' '}
                  <Title level={2} style={{margin: 0, color: 'white'}}>
                    75%
                  </Title>
                </Col>
                <Col>
                  <Chart />
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </Card>

      <Card bordered={false}>
        <Row
          justify="space-between"
          align="middle"
          style={{marginBottom: '16px'}}
        >
          <Col>
            <Space direction="vertical" size={2}>
              <Title level={5} style={{margin: 0}}>
                Student Details
              </Title>
              <Text type="secondary">Student Count: 2000</Text>
            </Space>
          </Col>
          <Col xs={24} md={8} style={{marginTop: '16px', marginBottom: '16px'}}>
            <Row gutter={[16, 14]}>
              <Input
                placeholder="Search by Student Name or Id"
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                }}
              />

              <Col xs={12}>
                <Select
                  style={{width: '100%'}}
                  value={classFilter}
                  onChange={(value) => {
                    setClassFilter(value);
                  }}
                >
                  <Option value="All Classes">All Classes</Option>
                  <Option value="Class 10">Class 10</Option>
                  <Option value="Class 11">Class 11</Option>
                  <Option value="Class 12">Class 12</Option>
                </Select>
              </Col>
              <Col xs={12}>
                <Select
                  style={{width: '100%'}}
                  value={responseFilter}
                  onChange={(value) => {
                    setResponseFilter(value);
                  }}
                >
                  <Option value="All">All</Option>
                  <Option value="Responded">Responded</Option>
                  <Option value="Not Responded">Not Responded</Option>
                </Select>
              </Col>
            </Row>
          </Col>
        </Row>

        {/* <Row gutter={16} style={{marginBottom: '16px'}}></Row> */}

        <Table
          columns={columns}
          dataSource={studentsData}
          pagination={{pageSize: 10}}
          size="middle"
          bordered
        />
      </Card>

      <StudentDetailsDrawer
        visible={drawerOpen}
        onClose={onDrawerClose}
        form={{} as any}
        onSubmit={() => {}}
        loading={false}
        currentEditingStudent={null}
        studentInfo={{
          name: studentsData[0].name,
          id: studentsData[0].id,
          totalEmissions: studentsData[0].emissions,
          totalChallengesTaken: studentsData[0].challengesTaken.toString(),
          rewardPointsEarned: studentsData[0].rewardPoints.toString(),
          familyMembers: {
            numberOfMembers: '4',
            father: 'Mr. K',
            mother: 'Mrs. K',
            sister: 'Ms. K'
          }
        }}
      />
    </Card>
  );
};

export default Overview;
