/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import {message} from 'antd';
import type {MessageInstance} from 'antd/es/message/interface';
import {createContext, ReactNode, useContext} from 'react';

const MessageContext = createContext<{
  messageApi: MessageInstance;
} | null>(null);

export function MessageProvider({children}: {children: ReactNode}) {
  const [messageApi, contextHolder] = message.useMessage();

  return (
    // eslint-disable-next-line react/react-in-jsx-scope
    <MessageContext.Provider value={{messageApi}}>
      {children}
      {contextHolder}
    </MessageContext.Provider>
  );
}

export function useMessageContext() {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessageContext must be used within a MessageProvider');
  }

  return context.messageApi;
}
