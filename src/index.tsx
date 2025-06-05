/* eslint-disable no-console */
// import {AppState} from '@auth0/auth0-react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';

import './index.css';
import './libraries/I18N/config';
import App from './App';
import {AuthProvider} from './context/AuthContext';
import {MessageProvider} from './context/MessageContext';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

// const onRedirectCallback = (appState: AppState) => {
//   return appState?.returnTo
//     ? `${window.location.origin}${appState.returnTo}`
//     : `${window.location.origin}`;
// };

// const processEnv = process.env;

root.render(
  <MessageProvider>
    <BrowserRouter>
      <AuthProvider>
        {/* <Auth0Provider
        domain={processEnv.REACT_APP_AUTH_DOMAIN ?? ''}
        clientId={processEnv.REACT_APP_AUTH_CLIENT_ID ?? ''}
        onRedirectCallback={(appState) => {
          onRedirectCallback(appState as AppState);
        }}
        authorizationParams={{
          redirect_uri: `${window.location.origin}`
        }}
      > */}
        <App />
        {/* </Auth0Provider> */}
      </AuthProvider>
    </BrowserRouter>
  </MessageProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
