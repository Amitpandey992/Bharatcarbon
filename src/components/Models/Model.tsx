import {Modal} from 'antd';
import React from 'react';

interface modelProps {
  title: string;
  open: boolean;
  confirmLoading: boolean;
  handleOk: () => void;
  handleCancel: () => void;
  element: React.ReactNode;
  className: string;
}
const Model: React.FC<modelProps> = ({
  title,
  open,
  confirmLoading,
  handleOk,
  handleCancel,
  element,
  className
}) => {

  return (
    <Modal
      title={title}
      open={open}
      onOk={handleOk}
      confirmLoading={confirmLoading}
      onCancel={handleCancel}
      footer={null}
      className={className}
    >
      {element}
    </Modal>
  );
};

export default Model;
