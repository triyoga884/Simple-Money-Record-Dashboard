import { NavLink } from 'react-router-dom';
import { Button, Card, Col, Row, Statistic, Typography } from 'antd';

const { Title, Text } = Typography;

export default function LandingPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={3}>Order Management Dashboard</Title>
        <Text type="secondary">Manage orders, track analytics, and configure system settings from one place.</Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Active Orders" value={12} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Shipped Today" value={8} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Pending Settings" value={3} />
          </Card>
        </Col>
      </Row>

      <Card style={{ marginTop: 16 }}>
        <Title level={5}>Quick Actions</Title>
        <Button type="primary">
          <NavLink to="/orders">View Orders</NavLink>
        </Button>
      </Card>
    </div>
  );
}
