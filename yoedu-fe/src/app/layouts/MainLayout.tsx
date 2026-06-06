import { useState } from 'react';

import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import AppSidebar from './components/AppSidebar';
import AppHeader from './components/AppHeader';

const { Content } = Layout;

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout className="h-screen bg-gray-50">
      <AppSidebar collapsed={collapsed} />

      <Layout className="bg-gray-50">
        <AppHeader collapsed={collapsed} setCollapsed={setCollapsed} />

        <Content className="p-8 overflow-auto bg-gray-50">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
