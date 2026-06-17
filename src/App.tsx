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
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme="light">
        <div style={{ height: 32, margin: 16, background: 'rgba(0, 0, 0, 0.05)', borderRadius: 6 }} />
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
        <Header style={{ background: '#fff', padding: '0 24px' }}>
          <Title level={4} style={{ margin: '16px 0' }}>
            {pageTitles[location.pathname] || 'Order Management'}
          </Title>
        </Header>

        <Content style={{ margin: '24px', background: '#fff', padding: 24, borderRadius: 8 }}>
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
