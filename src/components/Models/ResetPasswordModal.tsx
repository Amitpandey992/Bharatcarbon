// /* eslint-disable @typescript-eslint/no-misused-promises */
// /* eslint-disable @typescript-eslint/explicit-module-boundary-types */
// import {LoadingOutlined} from '@ant-design/icons';
// import {Modal, Form, Input, Button} from 'antd';
// import React, {useEffect, useState} from 'react';

// import {useAuth} from '../../context/AuthContext';
// import {useMessageContext} from '../../context/MessageContext';
// import {ResetPasswordService} from '../../services/resetPassword.service';

// const ResetPasswordModal = () => {
//   const [isModalVisible, setIsModalVisible] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [form] = Form.useForm();
//   const messageApi = useMessageContext();
//   const {user} = useAuth();

//   const instituteData = JSON.parse(
//     localStorage.getItem('currentLoggedInData') ?? '{}'
//   );

//   useEffect(() => {
//     // Show modal only once after login or based on a flag
//     console.warn(instituteData);

//     if (!instituteData.passwordUpdated) {
//       setIsModalVisible(true);
//     }
//   }, []);

//   const handleCancel = () => {
//     setIsModalVisible(false);
//   };

//   const handleFinish = async (values: any) => {
//     setIsLoading(true);
//     const {oldPassword, newPassword, confirmPassword} = values;

//     if (newPassword !== confirmPassword) {
//       setIsLoading(false);
//       await messageApi.open({
//         type: 'error',
//         content: 'New password and confirm password do not match.'
//       });

//       return;
//     }

//     try {
//       const response = await ResetPasswordService.resetPassword(
//         user._id,
//         oldPassword,
//         newPassword,
//         true
//       );
//       if (response.status === 'success') {
//         instituteData.passwordUpdated = true;
//         localStorage.setItem(
//           'currentLoggedInData',
//           JSON.stringify(instituteData)
//         );
//         setIsLoading(false);
//         form.resetFields();
//         await messageApi.open({
//           type: 'success',
//           content: 'Password Changed Successfully.'
//         });

//         setIsModalVisible(false);
//       } else {
//         setIsLoading(false);
//         await messageApi.open({
//           type: 'error',
//           content: 'Failed to change password.'
//         });
//       }
//     } catch (error: any) {
//       setIsLoading(false);
//       await messageApi.open({
//         type: 'error',
//         content: error.message
//       });
//     }
//   };

//   return (
//     <>
//       <Modal
//         title="Set New Password"
//         open={isModalVisible}
//         onCancel={handleCancel}
//         footer={null}
//         maskClosable={false}
//         closable={false}
//       >
//         <Form form={form} layout="vertical" onFinish={handleFinish}>
//           <Form.Item
//             name="oldPassword"
//             label="Old Password"
//             rules={[
//               {required: true, message: 'Please enter your old password'}
//             ]}
//           >
//             <Input.Password />
//           </Form.Item>

//           <Form.Item
//             name="newPassword"
//             label="New Password"
//             rules={[{required: true, message: 'Please enter a new password'}]}
//           >
//             <Input.Password />
//           </Form.Item>

//           <Form.Item
//             name="confirmPassword"
//             label="Confirm New Password"
//             rules={[
//               {required: true, message: 'Please confirm your new password'}
//             ]}
//           >
//             <Input.Password />
//           </Form.Item>

//           <Form.Item>
//             <Button
//               type="primary"
//               htmlType="submit"
//               block
//               style={{
//                 borderRadius: '4px',
//                 background: 'var(--Green-Light-Shades-green-900, #435B37)'
//               }}
//             >
//               {isLoading ? <LoadingOutlined /> : 'Set New Password'}
//             </Button>
//             <Button
//               onClick={handleCancel}
//               type="text"
//               block
//               style={{marginTop: 8}}
//             >
//               I&#39;ll do it later
//             </Button>
//           </Form.Item>
//         </Form>
//       </Modal>
//     </>
//   );
// };

// export default ResetPasswordModal;
