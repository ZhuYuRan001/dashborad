import { Form, Input, Button, Card } from "antd";

export default function Login({
  onLogin,
}: {
  onLogin: (username: string) => void;
}) {
  const onFinish = (values: any) => {
    onLogin(values.username || "");
  };

  return (
    <Card title="登录" className="max-w-md w-full">
      <Form
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ username: "" }}
      >
        <Form.Item label="用户名" name="username" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="密码" name="password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            登录
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
