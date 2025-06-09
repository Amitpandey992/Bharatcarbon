/* eslint-disable import/order */
/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {Layout, message} from 'antd';
import {jwtDecode} from 'jwt-decode';
import React, {useEffect, useState} from 'react';
import {Navigate, Route, Routes} from 'react-router-dom';

import CollapseSIdeNav from './CollapseSIdeNav';
import MainHeader from './components/Header/MainHeader';
import Loader from './components/Loader/Loader';
import BottomMenu from './components/Menu/BottomMenu';
import LogoMenu from './components/Menu/LogoMenu';
import Menu from './components/Menu/Menu';
import Home from './pages/home/Home';
import InstitutionInfo from './pages/schoolManagement/InstitutionInfo';

import './App.scss';
import Classes from './pages/schoolManagement/Classes';
import Permissions from './pages/schoolManagement/Permissions';
import Students from './pages/schoolManagement/Students';
import Overview from './pages/schoolManagement/Overview';
import AnalyticsDashboard from './pages/schoolManagement/AnalyticsDashboard';
import ActivityLog from './pages/ActivityLog';
import Login from './pages/Login';
import {useAuth} from './context/AuthContext';
import CreateSchool from './pages/superAdmin/CreateSchool';
import SetNewPassword from './pages/SetNewPassword';
import CollegeInfo from './pages/collegeManagement/CollegeInfo';
import Department from './pages/collegeManagement/Department';
import CollegePermission from './pages/collegeManagement/CollegePermission';
import CollegeStudents from './pages/collegeManagement/CollegeStudents';
import CollegeAnalytics from './pages/collegeManagement/CollegeAnalytics';
import CollegeOverView from './pages/collegeManagement/CollegeOverView';

const App: React.FC = () => {
  const [, contextHolder] = message.useMessage();
  const {Header, Sider, Content} = Layout;
  const [openKeys, setOpenKeys] = useState<string[]>(['master']);
  const [collapsed, setCollapsed] = useState(false);
  const arrowDirection = collapsed ? 'right' : 'left';
  const {isAuthenticated, user, currentLoggedInData} = useAuth();
  // const currentLoggedInData = JSON.parse(
  //   localStorage.getItem('currentLoggedInData') ?? '{}'
  // );

  console.warn(
    'currentLoggedInData',
    isAuthenticated,
    user,
    currentLoggedInData?.institute?.passwordUpdated
  );

  return (
    <>
      {contextHolder}
      {!isAuthenticated ? (
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      ) : (
        <>
          {isAuthenticated &&
          !currentLoggedInData?.institute?.passwordUpdated ? (
            <Routes>
              <Route path="/" element={<Navigate to="/setnewpassword" />} />
              <Route path="/setnewpassword" element={<SetNewPassword />} />
            </Routes>
          ) : (
            <Layout className="main">
              {contextHolder}
              <Sider
                className="sideNavContainer"
                collapsible={true}
                collapsed={collapsed}
                onCollapse={(value) => {
                  setCollapsed(value);
                }}
                trigger={<CollapseSIdeNav arrowDirection={arrowDirection} />}
              >
                <LogoMenu />
                <Menu setOpenKeys={setOpenKeys} openKeys={openKeys} />
                <BottomMenu setOpenKeys={setOpenKeys} openKeys={openKeys} />
              </Sider>
              <Layout>
                <Header className="header">
                  <MainHeader />
                </Header>
                <Content className="mainContent">
                  <Routes>
                    {currentLoggedInData?.institute?.institutionType ===
                      'Teacher' && (
                      <>
                        <Route path="/" element={<Navigate to="/Students" />} />
                        <Route path="/Students" element={<Students />} />
                      </>
                    )}
                    {currentLoggedInData?.institute?.institutionType ===
                      'HOD' && (
                      <>
                        <Route path="/" element={<Navigate to="/Students" />} />
                        <Route path="/Students" element={<CollegeStudents />} />
                      </>
                    )}
                    {user?.role_id === 1 ? (
                      <>
                        <Route
                          path="/"
                          element={<Navigate to="/Create-Institute" />}
                        />
                        <Route
                          path="/Create-Institute"
                          element={<CreateSchool />}
                        />
                      </>
                    ) : (
                      <>
                        <Route path="/" element={<Navigate to="/Home" />} />
                        <Route path="/Home" element={<Home />} />
                      </>
                    )}
                    {currentLoggedInData?.institute?.institutionType ===
                    'School' ? (
                      <>
                        <Route
                          path="/Institution/Institution-Info"
                          element={<InstitutionInfo />}
                        />
                        <Route
                          path="/Institution/Classes"
                          element={<Classes />}
                        />
                        <Route
                          path="/Institution/Permissions"
                          element={<Permissions />}
                        />
                        <Route
                          path="/Institution/Students"
                          element={<Students />}
                        />

                        <Route
                          path="/Sustainability/Overview"
                          element={<Overview />}
                        />
                        <Route
                          path="/Sustainability/Analytics"
                          element={<AnalyticsDashboard />}
                        />
                        <Route path="/activitylog" element={<ActivityLog />} />
                      </>
                    ) : (
                      <>
                        <Route
                          path="/Institution/Institution-Info"
                          element={<CollegeInfo />}
                        />
                        <Route
                          path="/Institution/department"
                          element={<Department />}
                        />
                        <Route
                          path="/Institution/college_permissions"
                          element={<CollegePermission />}
                        />
                        <Route
                          path="/Institution/college_Students"
                          element={<CollegeStudents />}
                        />

                        <Route
                          path="/Sustainability/college_overview"
                          element={<CollegeOverView />}
                        />
                        <Route
                          path="/Sustainability/college_analytics"
                          element={<CollegeAnalytics />}
                        />
                        <Route path="/activitylog" element={<ActivityLog />} />
                      </>
                    )}
                  </Routes>
                </Content>
              </Layout>
            </Layout>
          )}
        </>
      )}
    </>
  );
};

export default App;
