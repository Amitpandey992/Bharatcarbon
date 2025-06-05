import {QuestionCircleOutlined, UserOutlined} from '@ant-design/icons';
import {
  Card,
  Row,
  Col,
  Typography,
  Select,
  DatePicker,
  Space,
  Tooltip
} from 'antd';
import React, {useState} from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
  PieChart,
  Pie
} from 'recharts';

import {ReactComponent as FlowerIcon} from '../../assets/icons/flower.svg';
import {ReactComponent as AppleIcon} from '../../assets/icons/Frame 25.svg';
import {ReactComponent as House} from '../../assets/icons/Frame 26.svg';
import {ReactComponent as Car} from '../../assets/icons/Frame 27.svg';
import {ReactComponent as Box} from '../../assets/icons/Frame 28.svg';
import {ReactComponent as Cup} from '../../assets/icons/Frame 29.svg';
import {ReactComponent as Medel} from '../../assets/icons/medel.svg';
import {ReactComponent as Trophy} from '../../assets/icons/trophy.svg';

const {Title, Text} = Typography;
const {Option} = Select;

// Custom icons for emission contributors
const NutritionIcon = () => (
  <div className="rounded-icon" style={{backgroundColor: '#435B37'}}>
    <span role="img" aria-label="nutrition">
      <AppleIcon />
    </span>
  </div>
);

const HousingIcon = () => (
  <div className="rounded-icon" style={{backgroundColor: '#d5f5f5'}}>
    <span role="img" aria-label="housing">
      <House />
    </span>
  </div>
);

const MobilityIcon = () => (
  <div className="rounded-icon" style={{backgroundColor: '#d5e5f5'}}>
    <span role="img" aria-label="mobility">
      <Car />
    </span>
  </div>
);

const ConsumerGoodsIcon = () => (
  <div className="rounded-icon" style={{backgroundColor: '#f5e5d5'}}>
    <span role="img" aria-label="consumer goods">
      <Box />
    </span>
  </div>
);

const LeisureServicesIcon = () => (
  <div className="rounded-icon" style={{backgroundColor: '#f5f5d5'}}>
    <span role="img" aria-label="leisure">
      <Cup />
    </span>
  </div>
);

const AnalyticsDashboard: React.FC = () => {
  const [classFilter, setClassFilter] = useState<string>('All Classes');

  const data = [
    {
      name: 'Nutrition',
      value: 16,
      percentage: 16,
      color: '#91C577',
      textColor: '#282A3A',
      icon: <NutritionIcon />
    },
    {
      name: 'Housing',
      value: 23,
      percentage: 23,
      color: '#6AECD3',
      textColor: '#282A3A',
      icon: <HousingIcon />
    },
    {
      name: 'Mobility',
      value: 40,
      percentage: 40,
      color: '#023A5B',
      textColor: '#FFFFFF',
      icon: <MobilityIcon />
    },
    {
      name: 'Consumer Goods',
      value: 6,
      percentage: 6,
      color: '#FF832B',
      textColor: '#282A3A',
      icon: <ConsumerGoodsIcon />
    },
    {
      name: 'Leisure & Services',
      value: 22,
      percentage: 22,
      color: '#F1C21B',
      textColor: '#282A3A',
      icon: <LeisureServicesIcon />
    }
  ];

  // Data for emissions from classes
  const classEmissionsData = [
    {
      class: 'Class: 6',
      'Section A': 25,
      'Section B': 40,
      'Section C': 0,
      'Section D': 0
    },
    {
      class: 'Class: 7',
      'Section A': 72,
      'Section B': 52,
      'Section C': 0,
      'Section D': 0
    },
    {
      class: 'Class: 8',
      'Section A': 40,
      'Section B': 20,
      'Section C': 30,
      'Section D': 82
    },
    {
      class: 'Class: 9',
      'Section A': 40,
      'Section B': 52,
      'Section C': 0,
      'Section D': 0
    },
    {
      class: 'Class: 10',
      'Section A': 40,
      'Section B': 72,
      'Section C': 24,
      'Section D': 0
    }
  ];

  // Data for response rate circular progress
  const responseRateData = [
    {name: 'Provided Input', value: 70, color: '#26C6DA'},
    {name: 'Not Provided Input', value: 30, color: '#CFD8DC'}
  ];

  // Data for per capita emission benchmark
  const emissionBenchmarkData = [
    {name: 'Above Benchmark', value: 70, color: '#FF7F50'},
    {name: 'Below Benchmark', value: 30, color: '#4CAF50'}
  ];

  // const renderCustomizedLabel = (props: any) => {
  //   const {x, y, width, height, value} = props;
  //   const radius = 10;

  //   return (
  //     <g>
  //       <circle cx={x + width / 2} cy={y - radius} r={radius} fill="#FF6D00" />
  //       <text
  //         x={x + width / 2}
  //         y={y - radius}
  //         textAnchor="middle"
  //         dominantBaseline="middle"
  //         fill="#FFFFFF"
  //         fontSize={10}
  //       >
  //         {value}
  //       </text>
  //     </g>
  //   );
  // };

  // Custom shape for the bar chart label
  const CustomBarLabel = ({x, y, width, value}: any) => {
    return (
      <g>
        <rect
          x={x + width / 2 - 30}
          y={y - 20}
          width={60}
          height={25}
          rx={12.5}
          ry={12.5}
          fill="#FF7F50"
        />
        <text
          x={x + width / 2}
          y={y - 7}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#FFFFFF"
          fontSize={12}
        >
          {value} tCO2e
        </text>
      </g>
    );
  };

  // Custom content for the tooltip
  const CustomTooltip = ({active, payload}: any) => {
    if (active && payload?.length) {
      return (
        <div
          className="custom-tooltip"
          style={{
            backgroundColor: '#FFF',
            padding: '10px',
            border: '1px solid #CCC'
          }}
        >
          <p className="label">{`${payload[0].name} : ${payload[0].value} tCO2e`}</p>
        </div>
      );
    }
    
return null;
  };

  return (
    <Card>
      {/* Header with Title and Year Picker */}
      <Card bordered={false}>
        <Row justify="space-between" align="middle">
          <Col>
            <Title level={4} style={{margin: 0}}>
              Analytics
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
      </Card>

      {/* Emission Overview Cards */}
      <Row gutter={16} style={{marginBottom: '24px'}}>
        <Col xs={24} md={8}>
          <div
            style={{
              backgroundColor: '#E1F3D9'
            }}
            className="section_container"
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <Text className="section_heading">Emissions</Text>
              <FlowerIcon style={{fontSize: '24px', color: '#4CAF50'}} />
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Text
                type="secondary"
                className="class_section"
                style={{color: '#282A3A'}}
              >
                Total Emissions
              </Text>
              <div style={{display: 'flex'}}>
                <Title level={2} className="decimal">
                  20.03
                </Title>
                <Text style={{marginLeft: '4px'}} className="emission_number">
                  tCO2e
                </Text>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} md={8}>
          <div
            style={{
              backgroundColor: '#BAF6EB'
            }}
            className="section_container"
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <Text className="section_heading">Least Emitting Class</Text>
              <Trophy style={{fontSize: '24px', color: '#26C6DA'}} />
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '5px'
              }}
            >
              <Text
                type="secondary"
                className="class_section"
                style={{color: '#282A3A'}}
              >
                Class: 6, Section: B
              </Text>
              <div style={{display: 'flex'}}>
                <Title level={2} className="decimal">
                  3.30
                </Title>
                <Text className="emission_number">tCO2e</Text>
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} md={8}>
          <div
            style={{
              backgroundColor: '#FFF3EA'
            }}
            className="section_container"
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <Text className="section_heading">Least Emitting Student</Text>
              <Medel style={{fontSize: '24px', color: '#FF9800'}} />
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '5px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  gap: '5px'
                }}
              >
                <UserOutlined />
                <Text className="student_name">Mayank Aryan</Text>
              </div>
              <Text
                type="secondary"
                className="class_section"
                style={{color: '#282A3A'}}
              >
                Class: 6, Section: B
              </Text>
              <div style={{display: 'flex'}}>
                <Title level={2} className="decimal">
                  3.30
                </Title>
                <Text className="emission_number">tCO2e</Text>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      <div className="emissions-chart-container">
        <h2 className="emissions-title">
          Emission Contributors <span className="info-icon">ⓘ</span>
        </h2>

        <div className="chart-wrapper">
          {data.map((item, index) => (
            <div key={index} className="bar-row">
              <div
                className="bar-container"
                style={{border: `1px solid ${item.color}`}}
              >
                <div
                  className="bar"
                  style={{
                    width: `${(item.value / 80) * 100}%`,
                    backgroundColor: item.color,
                    // borderTopLeftRadius: 'none',
                    // borderBottomLeftRadius: 'none',
                    // borderRadius: "100px 100px 0px 0px",
                    color: item.textColor,
                    border: `1px solid ${item.color}`
                  }}
                >
                  <div
                    style={{
                      marginLeft: '10px'
                    }}
                  >
                    {item.name}
                  </div>
                </div>
              </div>
              <div
                className="icon-container"
                style={{backgroundColor: item.color + '33'}}
              >
                {item.icon}
              </div>
              <div className="value-container">
                <span>{item.value} tCO2e</span>
              </div>
            </div>
          ))}
        </div>

        <div className="x-axis">
          {[
            0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80
          ].map((value) => (
            <div
              key={value}
              className="tick-value"
              style={{
                color: '#5B5D6B'
              }}
            >
              {value}
            </div>
          ))}
          <div className="axis-label">X-Axis: in tCO2e</div>
        </div>
      </div>

      {/* Emissions from Classes Chart */}
      <Card
        bordered={true}
        style={{marginBlock: '24px', border: '1px solid #B3B5BD'}}
        title={
          <Space>
            <span>Emissions from Classes</span>
            <Tooltip title="Emissions produced by each class and section">
              <QuestionCircleOutlined />
            </Tooltip>
          </Space>
        }
        extra={
          <Select
            style={{width: '200px'}}
            value={classFilter}
            onChange={(value) => { setClassFilter(value); }}
          >
            <Option value="All Classes">All Classes</Option>
            <Option value="Class 6">Class 6</Option>
            <Option value="Class 7">Class 7</Option>
            <Option value="Class 8">Class 8</Option>
            <Option value="Class 9">Class 9</Option>
            <Option value="Class 10">Class 10</Option>
          </Select>
        }
      >
        <div style={{height: '300px', marginBottom: '20px'}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={classEmissionsData}
              margin={{top: 20, right: 30, left: 20, bottom: 5}}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="class" />
              <YAxis
                label={{value: 'tCO2e', angle: -90, position: 'insideLeft'}}
              />
              <RechartsTooltip content={<CustomTooltip />} />
              <Bar dataKey="Section A" fill="#0D3B66">
                {/* Conditionally render label for Class 8, Section A */}
                <LabelList
                  dataKey="Section A"
                  position="top"
                  content={(props: any) => {
                    if (props.value === 40 && props.index === 2) {
                      // Class 8, Section A
                      return <CustomBarLabel {...props} />;
                    }
                    
return null;
                  }}
                />
              </Bar>
              <Bar dataKey="Section B" fill="#8BC34A" />
              <Bar dataKey="Section C" fill="#26C6DA" />
              <Bar dataKey="Section D" fill="#F1C40F" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div
          style={{display: 'flex', justifyContent: 'center', marginTop: '10px'}}
        >
          <Space size="large">
            <Space>
              <span
                style={{
                  display: 'inline-block',
                  width: '16px',
                  height: '16px',
                  backgroundColor: '#0D3B66',
                  borderRadius: '2px'
                }}
              ></span>
              <span>Section A</span>
            </Space>
            <Space>
              <span
                style={{
                  display: 'inline-block',
                  width: '16px',
                  height: '16px',
                  backgroundColor: '#8BC34A',
                  borderRadius: '2px'
                }}
              ></span>
              <span>Section B</span>
            </Space>
            <Space>
              <span
                style={{
                  display: 'inline-block',
                  width: '16px',
                  height: '16px',
                  backgroundColor: '#26C6DA',
                  borderRadius: '2px'
                }}
              ></span>
              <span>Section C</span>
            </Space>
            <Space>
              <span
                style={{
                  display: 'inline-block',
                  width: '16px',
                  height: '16px',
                  backgroundColor: '#F1C40F',
                  borderRadius: '2px'
                }}
              ></span>
              <span>Section D</span>
            </Space>
          </Space>
        </div>
      </Card>

      {/* Response Rate and Emission Benchmark */}
      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Card
            bordered={true}
            style={{border: '1px solid #B3B5BD'}}
            title={
              <Space>
                <span>Response Rate For App</span>
                <Tooltip title="Percentage of students who have provided input">
                  <QuestionCircleOutlined />
                </Tooltip>
              </Space>
            }
          >
            <div style={{height: '280px', position: 'relative'}}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={responseRateData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                  >
                    {responseRateData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center'
                }}
              >
                <Title level={2} style={{margin: 0}}>
                  2000
                </Title>
                <Text type="secondary">Total Students</Text>
              </div>
            </div>
            <Row gutter={16} style={{marginTop: '20px'}}>
              <Col span={12}>
                <Space align="center">
                  <span
                    style={{
                      display: 'inline-block',
                      width: '12px',
                      height: '12px',
                      backgroundColor: '#26C6DA',
                      borderRadius: '50%'
                    }}
                  ></span>
                  <div>
                    <div>
                      <Text>Provided Input</Text>
                      <span
                        style={{
                          marginLeft: '8px',
                          background: '#1E293B',
                          color: 'white',
                          borderRadius: '16px',
                          padding: '2px 8px',
                          fontSize: '12px'
                        }}
                      >
                        70%
                      </span>
                    </div>
                    <Text strong>1200 Students</Text>
                  </div>
                </Space>
              </Col>
              <Col span={12}>
                <Space align="center">
                  <span
                    style={{
                      display: 'inline-block',
                      width: '12px',
                      height: '12px',
                      backgroundColor: '#CFD8DC',
                      borderRadius: '50%'
                    }}
                  ></span>
                  <div>
                    <div>
                      <Text>Not Provided Input</Text>
                      <span
                        style={{
                          marginLeft: '8px',
                          background: '#1E293B',
                          color: 'white',
                          borderRadius: '16px',
                          padding: '2px 8px',
                          fontSize: '12px'
                        }}
                      >
                        30%
                      </span>
                    </div>
                    <Text strong>800 Students</Text>
                  </div>
                </Space>
              </Col>
            </Row>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card
            bordered={true}
            style={{border: '1px solid #B3B5BD'}}
            title={
              <Space>
                <span>Per Capita Emission Benchmark</span>
                <Tooltip title="Students compared to emission benchmark">
                  <QuestionCircleOutlined />
                </Tooltip>
              </Space>
            }
          >
            <div style={{height: '280px', position: 'relative'}}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={emissionBenchmarkData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                  >
                    {emissionBenchmarkData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center'
                }}
              >
                <Title level={2} style={{margin: 0}}>
                  2000
                </Title>
                <Text type="secondary">Total Students</Text>
              </div>
            </div>
            <Row gutter={16} style={{marginTop: '20px'}}>
              <Col span={12}>
                <Space align="center">
                  <span
                    style={{
                      display: 'inline-block',
                      width: '12px',
                      height: '12px',
                      backgroundColor: '#FF7F50',
                      borderRadius: '50%'
                    }}
                  ></span>
                  <div>
                    <div>
                      <Text>Above Benchmark</Text>
                      <span
                        style={{
                          marginLeft: '8px',
                          background: '#1E293B',
                          color: 'white',
                          borderRadius: '16px',
                          padding: '2px 8px',
                          fontSize: '12px'
                        }}
                      >
                        70%
                      </span>
                    </div>
                    <Text strong>1200 Students</Text>
                  </div>
                </Space>
              </Col>
              <Col span={12}>
                <Space align="center">
                  <span
                    style={{
                      display: 'inline-block',
                      width: '12px',
                      height: '12px',
                      backgroundColor: '#4CAF50',
                      borderRadius: '50%'
                    }}
                  ></span>
                  <div>
                    <div>
                      <Text>Below Benchmark</Text>
                      <span
                        style={{
                          marginLeft: '8px',
                          background: '#1E293B',
                          color: 'white',
                          borderRadius: '16px',
                          padding: '2px 8px',
                          fontSize: '12px'
                        }}
                      >
                        30%
                      </span>
                    </div>
                    <Text strong>800 Students</Text>
                  </div>
                </Space>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Card>
  );
};

export default AnalyticsDashboard;
