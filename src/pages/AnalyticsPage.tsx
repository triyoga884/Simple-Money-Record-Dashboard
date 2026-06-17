import { Card, Col, Progress, Row, Statistic, Typography } from 'antd';

const { Title, Text } = Typography;

export default function AnalyticsPage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={3}>Analytics</Title>
        <Text type="secondary">Track order volume, fulfillment status, and revenue performance.</Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Monthly Orders" value={186} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Fulfillment Rate" value={94} suffix="%" />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="Revenue" value={24890} prefix="$" />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} md={12}>
          <Card title="Order Status">
            <Progress percent={45} status="active" />
            <Text type="secondary">Processing</Text>
            <Progress percent={35} status="success" />
            <Text type="secondary">Shipped</Text>
            <Progress percent={20} status="exception" />
            <Text type="secondary">Delayed</Text>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Revenue Trend">
            <Progress type="dashboard" percent={72} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
