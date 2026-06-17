import { useState } from 'react';
import {
  Table, Tag, Button, Drawer, Form, Input, InputNumber,
  Space, Select, Typography, message
} from 'antd';
import {
  PlusOutlined, MinusCircleOutlined
} from '@ant-design/icons';

const { Title } = Typography;

type OrderItemInput = {
  name: string;
  quantity: number;
  price: number;
  key?: string;
};

type OrderItem = OrderItemInput & {
  key: string;
};

type Order = {
  id: string;
  customer: string;
  status: string;
  tracking?: string;
  items: OrderItem[];
};

const initialOrders: Order[] = [
  {
    id: 'ORD-001',
    customer: 'Acme Corp',
    status: 'Shipped',
    tracking: 'TRK-123456',
    items: [
      { key: '1', name: 'MacBook Pro 16"', quantity: 1, price: 2499 },
      { key: '2', name: 'USB-C Hub', quantity: 2, price: 45 }
    ]
  },
  {
    id: 'ORD-002',
    customer: 'Jane Doe',
    status: 'Processing',
    items: [
      { key: '1', name: 'AirPods Pro', quantity: 1, price: 199 }
    ]
  }
];

export default function OrderManagementDashboard() {
  const [orders, setOrders] = useState(initialOrders);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [form] = Form.useForm();

  const calculateTotal = (items: OrderItem[] | undefined) => {
    return items?.reduce((sum, item) => sum + (item.quantity * item.price), 0) || 0;
  };

  const columns = [
    { title: 'Order ID', dataIndex: 'id', key: 'id', fontWeight: 'bold' },
    { title: 'Customer', dataIndex: 'customer', key: 'customer' },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const color = status === 'Shipped' ? 'green' : 'blue';
        return <Tag color={color}>{status}</Tag>;
      }
    },
    {
      title: 'Total',
      key: 'total',
      render: (_: unknown, record: Order) => `$${calculateTotal(record.items).toFixed(2)}`
    }
  ];

  const expandedRowRender = (record: Order) => {
    const itemColumns = [
      { title: 'Product Name', dataIndex: 'name', key: 'name' },
      { title: 'Qty', dataIndex: 'quantity', key: 'quantity' },
      { title: 'Unit Price', dataIndex: 'price', key: 'price', render: (val: number) => `$${val}` },
      { title: 'Subtotal', key: 'subtotal', render: (_: unknown, item: OrderItem) => `$${(item.quantity * item.price).toFixed(2)}` }
    ];

    return <Table columns={itemColumns} dataSource={record.items} pagination={false} size="small" />;
  };

  const onFinish = (values: { customer: string; status: string; trackingNumber?: string; items: OrderItemInput[] }) => {
    const newOrder = {
      id: `ORD-00${orders.length + 1}`,
      customer: values.customer,
      status: values.status,
      tracking: values.trackingNumber,
      items: values.items.map((item: OrderItemInput, index: number) => ({ ...item, key: String(index) }))
    };

    setOrders([...orders, newOrder]);
    message.success('Order created successfully!');
    setDrawerVisible(false);
    form.resetFields();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setDrawerVisible(true)}>
          New Order
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={orders}
        rowKey="id"
        expandable={{ expandedRowRender }}
      />

      <Drawer
        title="Create New Order"
        size="large"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        extra={
          <Space>
            <Button onClick={() => setDrawerVisible(false)}>Cancel</Button>
            <Button onClick={() => form.submit()} type="primary">Submit</Button>
          </Space>
        }
      >
        <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ status: 'Processing' }}>
          <Form.Item name="customer" label="Customer Name" rules={[{ required: true }]}>
            <Input placeholder="Enter customer name" />
          </Form.Item>

          <Form.Item name="status" label="Order Status" rules={[{ required: true }]}>
            <Select>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
            </Select>
          </Form.Item>

          <Form.Item noStyle shouldUpdate={(prev, current) => prev.status !== current.status}>
            {({ getFieldValue }) =>
              getFieldValue('status') === 'Shipped' ? (
                <Form.Item name="trackingNumber" label="Tracking Number" rules={[{ required: true, message: 'Tracking is required when shipped' }]}>
                  <Input placeholder="e.g. TRK-123456" />
                </Form.Item>
              ) : null
            }
          </Form.Item>

          <Title level={5} style={{ marginTop: 24 }}>Order Items</Title>

          <Form.List
            name="items"
            rules={[
              {
                validator: async (_, items: OrderItemInput[] | undefined) => {
                  if (!items || items.length < 1) {
                    throw new Error('You must add at least one item to the order');
                  }
                }
              }
            ]}
          >
            {(fields, { add, remove }, { errors }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                    <Form.Item {...restField} name={[name, 'name']} rules={[{ required: true, message: 'Missing name' }]}>
                      <Input placeholder="Product Name" />
                    </Form.Item>
                    <Form.Item {...restField} name={[name, 'quantity']} rules={[{ required: true, message: 'Missing Qty' }]}>
                      <InputNumber placeholder="Qty" min={1} />
                    </Form.Item>
                    <Form.Item {...restField} name={[name, 'price']} rules={[{ required: true, message: 'Missing Price' }]}>
                      <InputNumber placeholder="Price" min={0} prefix="$" />
                    </Form.Item>
                    <MinusCircleOutlined onClick={() => remove(name)} style={{ color: 'red', cursor: 'pointer' }} />
                  </Space>
                ))}

                <Form.Item>
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                    Add Item
                  </Button>
                  <Form.ErrorList errors={errors} />
                </Form.Item>
              </>
            )}
          </Form.List>
        </Form>
      </Drawer>
    </div>
  );
}
