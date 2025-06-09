/* eslint-disable max-len */
import {Menu as MenuAnt, MenuProps} from 'antd';
import React, {useEffect} from 'react';
import {Link, useLocation, useNavigate} from 'react-router-dom';

import {ReactComponent as Building} from '../../assets/icons/Building_04.svg';
import {ReactComponent as Down} from '../../assets/icons/Caret_Down_SM.svg';
import {ReactComponent as Right} from '../../assets/icons/Chevron_Right_MD.svg';
import {ReactComponent as House} from '../../assets/icons/House_01.svg';
import {ReactComponent as Leaf} from '../../assets/icons/Leaf.svg';
import {useAuth} from '../../context/AuthContext';
import TranslatedText from '../../libraries/I18N/TranslatedText';

const Menu: React.FC<{
  setOpenKeys: React.Dispatch<React.SetStateAction<string[]>>;
  openKeys: string[];
}> = ({setOpenKeys, openKeys}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const {user} = useAuth();
  const currentLoggedInData = JSON.parse(
    localStorage.getItem('currentLoggedInData') ?? '{}'
  );
  const userRole =
    user?.role_id === 1
      ? 'superAdmin'
      : user?.role_id === 2
        ? 'schoolAdmin'
        : 'teacherAdmin';

  const sideNav = [
    {
      key: 'Home',
      icon: <House className="icon" style={{textAlign: 'center'}} />,
      label: <TranslatedText translationKey="Home" />,
      route: '/Home',
      disabled: false,
      role: 'schoolAdmin'
    },
    {
      key: 'Create-Institute',
      icon: <House className="icon" style={{textAlign: 'center'}} />,
      label: (
        <Link to={'/Create-Institute'}>
          <TranslatedText translationKey="Create-Institute" />
        </Link>
      ),
      role: 'superAdmin'
    },
    {
      key: 'Students',
      icon: <House className="icon" style={{textAlign: 'center'}} />,
      label: (
        <Link to={'/Students'}>
          <TranslatedText translationKey="Students" />
        </Link>
      ),
      role: 'teacherAdmin'
    },
    {
      key: 'Institution Management',
      icon: <Building className="icon" style={{textAlign: 'center'}} />,
      label: <TranslatedText translationKey="Institution Management" />,
      route: '/Institution',
      disabled: false,
      role: 'schoolAdmin',
      children: [
        {
          key: 'Institution-Info',
          label: (
            <Link to={'/Institution/Institution-Info'}>
              <TranslatedText translationKey="Institution Info" />
            </Link>
          ),
          role: 'schoolAdmin'
        },
        {
          key:
            currentLoggedInData?.institutionType === 'School'
              ? 'Classes'
              : 'Department',
          label: (
            <Link
              to={
                currentLoggedInData.institutionType === 'School'
                  ? '/Institution/Classes'
                  : '/Institution/department'
              }
            >
              <TranslatedText
                translationKey={
                  currentLoggedInData?.institutionType === 'School'
                    ? 'Classes'
                    : 'Department'
                }
              />
            </Link>
          ),
          role: 'schoolAdmin'
        },
        {
          key: 'Permissions',
          label: (
            <Link
              to={
                currentLoggedInData?.institutionType === 'School'
                  ? '/Institution/Permissions'
                  : '/Institution/college_permissions'
              }
            >
              <TranslatedText translationKey="Permissions" />
            </Link>
          ),
          role: 'schoolAdmin'
        },
        {
          key: 'Students',
          label: (
            <Link
              to={
                currentLoggedInData?.institutionType === 'School'
                  ? '/Institution/Students'
                  : '/Institution/college_Students'
              }
            >
              <TranslatedText translationKey="Students" />
            </Link>
          ),
          role: 'schoolAdmin'
        }
      ]
    },
    {
      key: 'Sustainability Metrics',
      icon: <Leaf className="icon" style={{textAlign: 'center'}} />,
      label: <TranslatedText translationKey="Sustainability Metrics" />,
      route: '/Sustainability',
      disabled: false,
      role: 'schoolAdmin',
      children: [
        {
          key: 'Overview',
          label: (
            <Link
              to={
                currentLoggedInData?.institutionType === 'School'
                  ? '/Sustainability/Overview'
                  : '/Sustainability/college_overview'
              }
            >
              <TranslatedText translationKey="Overview" />
            </Link>
          ),
          role: 'schoolAdmin'
        },
        {
          key: 'Analytics',
          label: (
            <Link
              to={
                currentLoggedInData?.institutionType === 'School'
                  ? '/Sustainability/Analytics'
                  : '/Sustainability/college_analytics'
              }
            >
              <TranslatedText translationKey="Analytics" />
            </Link>
          ),
          role: 'schoolAdmin'
        }
      ]
    }
  ];

  useEffect(() => {
    const path = location.pathname;
    const matchedNavItem = sideNav.find(
      (item) => item.route && path.startsWith(item.route)
    );

    if (matchedNavItem) {
      setOpenKeys([matchedNavItem.key]);
    }
  }, [location.pathname, setOpenKeys]);

  const handleRedirect = ({key}: {key: string}) => {
    const route = sideNav.find((item) => item.key === key)?.route ?? '';
    if (route) {
      navigate(route);
    }
  };

  const onOpenChange: MenuProps['onOpenChange'] = (keys) => {
    const lastKey = keys[keys.length - 1];
    keys.shift();

    setOpenKeys(keys.length > 0 ? keys : [lastKey]);
  };

  const filteredSideNav = sideNav
    .filter((item) => item.role === userRole)
    .map((item) => {
      if (item.children) {
        item.children = item.children.filter(
          (child) => child.role === userRole
        );
      }

      return item;
    });

  return (
    <div className="topMenu">
      <span className="menuTopTitle">Main Menu</span>
      <MenuAnt
        mode="inline"
        items={filteredSideNav}
        onClick={handleRedirect}
        openKeys={openKeys}
        onOpenChange={onOpenChange}
        expandIcon={({isOpen}) => {
          return isOpen ? <Down /> : <Right />;
        }}
        selectedKeys={location.pathname.split('/')}
        className="menu"
        triggerSubMenuAction="click"
      />
    </div>
  );
};

export default Menu;
