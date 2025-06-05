import {Popconfirm} from 'antd';
import React from 'react';

interface popupProps {
    open: boolean,
    title: string,
    description: string,
    isloading: boolean,
    handleOk: () => void,
    handleCancel: () => void
}

const Popup: React.FC<popupProps> = ({open, title, description, isloading, handleOk, handleCancel}) => {

  return (
    <Popconfirm
      title={title}
      description={description}
      open={open}
      onConfirm={handleOk}
      okButtonProps={{loading: isloading}}
      onCancel={handleCancel}
    />
  );
};

export default Popup;