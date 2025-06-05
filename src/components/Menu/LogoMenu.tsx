import {Flex} from 'antd';
import React from 'react';
import {useNavigate} from 'react-router-dom';

import titleLogo from '../../assets/LogoMain.svg';
import logo from '../../assets/TitleLogo.svg';
// import {ReactComponent as MainLogo} from '../../assets/Group 268.svg';

const LogoMenu: React.FC<{}> = () => {
  const navigate = useNavigate();

  return (
    <Flex className="logoMenu" align="center" justify="center">
      <Flex
        className="textButton"
        onClick={() => {
          navigate('/');
        }}
        align="center"
        gap={1}
      >
        <img src={titleLogo} alt="titleLogo" className="titleLogo" />
        <img src={logo} alt="logo" className="logo" />
      </Flex>
    </Flex>
  );
};

export default LogoMenu;
