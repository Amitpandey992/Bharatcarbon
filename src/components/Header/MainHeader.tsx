import React from 'react';

import {ReactComponent as Logout} from '../../assets/icons/Log_Out.svg';
import {useAuth} from '../../context/AuthContext';

const MainHeader: React.FC = () => {
  const {logout} = useAuth();

  return (
    <div
      style={{
        display: 'flex',
        padding: '16px 30px 10px 44px',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        height: 'fit-content'
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <p
          style={{
            color: 'var(--Neutrals-500, #777986)',
            fontSize: '12px',
            fontStyle: 'normal',
            fontWeight: '500',
            lineHeight: '120%',
            margin: 0,
            marginBottom: '4px'
          }}
        >
          Welcome back!
        </p>
        <span
          style={{
            color: 'var(--Neutrals-800, #282A3A)',
            fontSize: '16px',
            fontStyle: 'normal',
            fontWeight: '500',
            lineHeight: '120%'
          }}
        >
          User
        </span>
      </div>

      <div
        style={{
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px'
        }}
        onClick={logout}
      >
        <Logout className="icon" />
        <span
          style={{
            color: 'var(--Neutrals-800, #282A3A)',
            fontSize: '16px',
            fontStyle: 'normal',
            fontWeight: '500',
            lineHeight: '120%'
          }}
        >
          Logout
        </span>
      </div>
    </div>
  );
};

export default MainHeader;
