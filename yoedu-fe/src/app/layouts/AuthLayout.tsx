import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';

const { Content } = Layout;

const AuthLayout = () => {
  return (
    <Layout className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="flex items-center justify-center min-h-screen">
        <Content className="w-full max-w-md px-6 py-8">
          <Outlet />
        </Content>
      </div>
    </Layout>
  );
};

export default AuthLayout;
