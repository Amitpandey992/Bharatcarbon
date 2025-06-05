/* eslint-disable @typescript-eslint/prefer-optional-chain */
/* eslint-disable @typescript-eslint/no-confusing-void-expression */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {CalendarOutlined} from '@ant-design/icons';
import {
  Typography,
  Space,
  Table,
  Select,
  DatePicker,
  Row,
  Col,
  Card
} from 'antd';
import type {TableColumnsType} from 'antd';
import dayjs from 'dayjs';
import React, {useState} from 'react';

const {Title} = Typography;
const {RangePicker} = DatePicker;
const {Option} = Select;

// Define interface for activity log data
interface ActivityLogData {
  key: string;
  dateTime: string;
  action: string;
  actionTakenBy: string;
  description: string;
}

const ActivityLog: React.FC = () => {
  // Sample data for the table
  const activityData: ActivityLogData[] = [
    {
      key: '1',
      dateTime: '01/01/2024 09:00 pm IST',
      action: 'Login',
      actionTakenBy: 'someone@gmail.com',
      description: 'someone@gmail.com has loggerf in'
    },
    {
      key: '2',
      dateTime: '01/01/2024 09:00 pm IST',
      action: 'Viewed Analytics',
      actionTakenBy: 'someone@gmail.com',
      description: 'someone@gmail.com has viewed analytics'
    },
    {
      key: '3',
      dateTime: '01/01/2024 09:00 pm IST',
      action: 'Created record',
      actionTakenBy: 'someone@gmail.com',
      description: 'someone@gmail.com has created record'
    },
    {
      key: '4',
      dateTime: '01/01/2024 09:00 pm IST',
      action: 'Updated record',
      actionTakenBy: 'someone@gmail.com',
      description: 'someone@gmail.com has updated record'
    },
    {
      key: '5',
      dateTime: '01/01/2024 09:00 pm IST',
      action: 'Deleted record',
      actionTakenBy: 'someone@gmail.com',
      description: 'someone@gmail.com has deleted record'
    },
    {
      key: '6',
      dateTime: '01/01/2024 09:00 pm IST',
      action: 'Log out',
      actionTakenBy: 'someone@gmail.com',
      description: 'someone@gmail.com has loggerf out'
    },
    {
      key: '7',
      dateTime: '01/01/2024 09:00 pm IST',
      action: 'Login',
      actionTakenBy: 'someone@gmail.com',
      description: 'someone@gmail.com has loggerf in'
    },
    {
      key: '8',
      dateTime: '01/01/2024 09:00 pm IST',
      action: 'Created record',
      actionTakenBy: 'someone@gmail.com',
      description: 'someone@gmail.com has created a record'
    }
  ];

  // Define table columns
  const columns: TableColumnsType<ActivityLogData> = [
    {
      title: 'Date/Time',
      dataIndex: 'dateTime',
      key: 'dateTime',
      width: '20%'
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
      width: '15%'
    },
    {
      title: 'Action Taken By',
      dataIndex: 'actionTakenBy',
      key: 'actionTakenBy',
      width: '25%'
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      width: '40%'
    }
  ];

  // Initial date range for the RangePicker
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs]>([
    dayjs('2024-02-01'),
    dayjs('2024-06-10')
  ]);

  // Initial selected user for the dropdown
  const [selectedUser, setSelectedUser] = useState<string>('all');

  return (
    <div className="activity-log-container">
      <Card bordered={false}>
        <Row
          className="activity-log-header"
          gutter={16}
          justify="space-between"
          align="middle"
        >
          <Col>
            <Title level={4} className="activity-log-title">
              Activity Log
            </Title>
          </Col>
          <Col>
            <Space size={16}>
              <Select
                defaultValue="all"
                style={{width: 180}}
                onChange={(value) => setSelectedUser(value)}
                className="user-select"
              >
                <Option value="all">All Users</Option>
                <Option value="user1">User 1</Option>
                <Option value="user2">User 2</Option>
                <Option value="user3">User 3</Option>
              </Select>

              <RangePicker
                allowClear={false}
                format="DD/MM/YYYY"
                value={dateRange}
                onChange={(dates) => {
                  if (dates && dates[0] && dates[1]) {
                    setDateRange([dates[0], dates[1]]);
                  }
                }}
                className="date-range-picker"
                suffixIcon={<CalendarOutlined />}
                placeholder={['Start Date', 'End Date']}
              />
            </Space>
          </Col>
        </Row>

        <Table
          className="activity-log-table"
          columns={columns}
          dataSource={activityData}
          pagination={false}
          rowClassName={() => 'activity-log-row'}
        />
      </Card>
    </div>
  );
};

export default ActivityLog;
