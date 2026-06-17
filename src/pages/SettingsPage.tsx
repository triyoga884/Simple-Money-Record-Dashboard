import { Button, Card, Form, Input, Space, Switch, Typography, message } from 'antd';

const { Title, Text } = Typography;

type SettingsValues = {
  adminEmail: string;
  defaultStatus: string;
  emailNotifications: boolean;
};

export default function SettingsPage() {
  const [form] = Form.useForm();

  const onFinish = (values: SettingsValues) => {
    message.success('Settings saved successfully!');
    form.setFieldsValue(values);
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={3}>Settings</Title>
        <Text type="secondary">Configure notifications, order defaults, and system preferences.</Text>
      </div>

      <Card>
        <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{
          adminEmail: 'admin@example.com',
          defaultStatus: 'Processing',
          emailNotifications: true
        }}>
          <Form.Item name="adminEmail" label="Admin Email" rules={[{ required: true, type: 'email' }]}>
            <Input />
          </Form.Item>

          <Form.Item name="defaultStatus" label="Default Order Status">
            <Input />
          </Form.Item>

          <Form.Item name="emailNotifications" label="Email Notifications" valuePropName="checked">
            <Switch />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">Save Settings</Button>
              <Button onClick={() => form.resetFields()}>Reset</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
