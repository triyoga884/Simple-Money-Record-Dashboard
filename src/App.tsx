import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { DashboardOutlined, HomeOutlined, SettingOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { Layout, Menu, Typography } from 'antd';

import AnalyticsPage from './pages/AnalyticsPage';
import LandingPage from './pages/LandingPage';
import OrderManagementDashboard from './pages/OrderManagementDashboard';
import SettingsPage from './pages/SettingsPage';

const { Header, Content, Sider } = Layout;
const { Title } = Typography;

const menuItems = [
  {
    key: '/',
    label: 'Landing',
    path: '/',
    icon: <HomeOutlined />
  },
  {
    key: '/orders',
    label: 'Orders',
    path: '/orders',
    icon: <ShoppingCartOutlined />
  },
  {
    key: '/analytics',
    label: 'Analytics',
    path: '/analytics',
    icon: <DashboardOutlined />
  },
  {
    key: '/settings',
    label: 'Settings',
    path: '/settings',
    icon: <SettingOutlined />
  }
];

const pageTitles: Record<string, string> = {
  '/': 'Landing Page',
  '/orders': 'Order Management',
  '/analytics': 'Analytics',
  '/settings': 'Settings'
};

export default function App() {
  const location = useLocation();

  return (
    <Layout className="min-h-screen">
      <Sider theme="light">
        <div className="h-8 m-4 bg-gray-100 rounded-lg" />
        <Menu selectedKeys={[location.pathname]} mode="inline">
          {menuItems.map((item) => (
            <Menu.Item key={item.key} icon={item.icon}>
              <NavLink
                to={item.path}
                style={({ isActive }) => ({
                  color: isActive ? '#1677ff' : undefined
                })}
              >
                {item.label}
              </NavLink>
            </Menu.Item>
          ))}
        </Menu>
      </Sider>

      <Layout>
        <Header className="bg-white px-6">
          <Title level={4} style={{ margin: '16px 0' }}>
            {pageTitles[location.pathname] || 'Order Management'}
          </Title>
        </Header>

        <Content className="m-6 bg-white p-6 rounded-lg">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/orders" element={<OrderManagementDashboard />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
}
