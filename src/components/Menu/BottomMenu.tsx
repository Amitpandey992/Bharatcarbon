import {
  CaretUpOutlined,
  CaretDownOutlined,
  ProfileOutlined
} from '@ant-design/icons';
// import {useAuth0} from '@auth0/auth0-react';
import {Menu as MenuAnt, MenuProps} from 'antd';
import React from 'react';
import {useLocation, useNavigate} from 'react-router-dom';

import {ReactComponent as Logout} from '../../assets/icons/Log_Out.svg';
import {useAuth} from '../../context/AuthContext';
import TranslatedText from '../../libraries/I18N/TranslatedText';

const BottomMenu: React.FC<{
  setOpenKeys: React.Dispatch<React.SetStateAction<string[]>>;
  openKeys: string[];
}> = ({setOpenKeys, openKeys}) => {
  const navigate = useNavigate();
  const location = useLocation();
  // const {logout} = useAuth0();
  const {logout} = useAuth();

  const sideNavbottom = [
    {
      key: 'activityLog',
      icon: <ProfileOutlined className="icon" height={14} width={14} />,
      label: <TranslatedText translationKey="Activity Log" />,
      route: '/activitylog',
      disabled: false
    },
    {
      key: 'logout',
      icon: <Logout className="icon" />,
      label: <TranslatedText translationKey="Sign Out" />,
      onClick: () => {
        logout();
      },
      route: 'logout'
    }
  ];

  const handleRedirect = ({key}: {key: string}) => {
    const route = sideNavbottom.find((item) => item.key === key)?.route ?? '';
    if (route !== 'logout') {
      navigate(route);
    } else {
      const onClick =
        sideNavbottom.find((item) => item.key === key)?.onClick ?? '';
      if (onClick) {
        onClick();
      }
    }
  };

  const onOpenChange: MenuProps['onOpenChange'] = (keys) => {
    const lastKey = keys[keys.length - 1];
    keys.shift();

    setOpenKeys(keys.length > 0 ? keys : [lastKey]);
  };

  return (
    <div className="bottomMenu">
      <span className="menuTopTitle">General</span>
      <MenuAnt
        mode="inline"
        className="menu"
        items={sideNavbottom}
        openKeys={openKeys}
        onOpenChange={onOpenChange}
        onClick={handleRedirect}
        expandIcon={({isOpen}) => {
          return isOpen ? <CaretUpOutlined /> : <CaretDownOutlined />;
        }}
        defaultSelectedKeys={[
          location.pathname.split('/')[1],
          location.pathname.split('/')[2]
        ]}
        triggerSubMenuAction="click"
      />
    </div>
  );
};

export default BottomMenu;
