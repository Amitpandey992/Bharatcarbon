// import {CloseOutlined, ArrowUpOutlined} from '@ant-design/icons';
// import {Card, Row, Col, Button, Typography, Space} from 'antd';
// import React from 'react';

// const {Title, Text} = Typography;

// interface StudentDetailsProps {
//   studentName: string;
//   studentId: string;
//   totalEmissions: string;
//   totalChallengesTaken: string;
//   rewardPointsEarned: string;
//   familyMembers: {
//     numberOfMembers: string;
//     father: string;
//     mother: string;
//     sister: string;
//   };
//   onCancel: () => void;
// }

// const StudentDetailsPopup: React.FC<StudentDetailsProps> = ({
//   studentName,
//   studentId,
//   totalEmissions,
//   totalChallengesTaken,
//   rewardPointsEarned,
//   familyMembers,
//   onCancel
// }) => {
//   return (
//     <div className="student-details-popup-container">
//       <Row className="header-row">
//         <Col span={24}>
//           <div className="header">
//             <div className="circle-number">01</div>
//             <Text strong className="more-info-text">
//               More Info
//             </Text>
//           </div>
//         </Col>
//       </Row>

//       <Card bordered={false} className="main-card">
//         <div className="card-content">
//           <Title level={5} className="details-title">
//             Student Details
//           </Title>

//           <Card bordered className="details-card">
//             <Space direction="vertical" size="middle" className="details-space">
//               <div className="detail-row">
//                 <Text strong>Student Name:</Text>
//                 <Text>{studentName}</Text>
//               </div>

//               <div className="detail-row">
//                 <Text strong>Student Id:</Text>
//                 <Text>{studentId}</Text>
//               </div>

//               <div className="detail-row">
//                 <Text strong>Total Emissions:</Text>
//                 <div className="emissions-value">
//                   <Text>{totalEmissions} Kg CO2e</Text>
//                   <ArrowUpOutlined className="up-arrow" />
//                 </div>
//               </div>

//               <div className="detail-row">
//                 <Text strong>Total Challenges Taken:</Text>
//                 <div className="challenges-tag">
//                   <span>{totalChallengesTaken}</span>
//                 </div>
//               </div>

//               <div className="detail-row">
//                 <Text strong>Reward Points Earned:</Text>
//                 <div className="reward-tag">
//                   <span>{rewardPointsEarned}</span>
//                 </div>
//               </div>

//               <div className="detail-row">
//                 <Text strong>Number of Family Members Added:</Text>
//                 <Text>{familyMembers.numberOfMembers}</Text>
//               </div>

//               <div className="detail-row">
//                 <Text strong>Father:</Text>
//                 <Text>{familyMembers.father}</Text>
//               </div>

//               <div className="detail-row">
//                 <Text strong>Mother:</Text>
//                 <Text>{familyMembers.mother}</Text>
//               </div>

//               <div className="detail-row">
//                 <Text strong>Sister:</Text>
//                 <Text>{familyMembers.sister}</Text>
//               </div>
//             </Space>
//           </Card>
//         </div>
//       </Card>

//       <div className="cancel-button-container">
//         <Button
//           icon={<CloseOutlined />}
//           onClick={onCancel}
//           className="cancel-button"
//         >
//           Cancel
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default StudentDetailsPopup;
