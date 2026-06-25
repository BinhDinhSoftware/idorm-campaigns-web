"use client";
import signIn from "@/firebase/auth/signIn";
import { useAuthContext } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Form, Input, Button, Typography, message, Checkbox } from "antd";
import {
  MailOutlined,
  LockOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

interface LoginFormValues {
  email: string;
  password: string;
  remember: boolean;
}

function Page() {
  const [loading, setLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const { user } = useAuthContext();
  const router = useRouter();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      router.push("/admin");
    }
  }, [user, router]);

  // Handle form submission
  const handleForm = async (values: LoginFormValues) => {
    setLoading(true);

    // Attempt to sign in with provided email and password
    const { result, error } = await signIn(values.email, values.password);

    if (error) {
      // Display error notification
      const errorMessage =
        (error as any)?.code === "auth/invalid-credential"
          ? "Email hoặc mật khẩu không chính xác"
          : (error as any)?.code === "auth/too-many-requests"
            ? "Quá nhiều lần thử. Vui lòng thử lại sau"
            : "Đăng nhập thất bại. Vui lòng thử lại";

      messageApi.error(errorMessage);
      setLoading(false);
      return;
    }

    // Sign in successful
    messageApi.success("Đăng nhập thành công!");

    // Redirect to the admin page
    setTimeout(() => {
      router.push("/admin");
    }, 500);
  };

  return (
    <>
      {contextHolder}
      <div className="login-page">
        {/* Hero Section */}
        <div className="login-hero">
          <div className="login-hero-decoration" />
          <div className="login-hero-decoration" />
          <div className="login-hero-content">
            <div className="login-hero-logo">
              <AppstoreOutlined style={{ marginRight: 12, fontSize: 48 }} />
              iDorm
            </div>
            <div className="login-hero-tagline">
              Hệ thống quản lý chiến dịch quảng cáo
              <br />
              và banner cho ứng dụng ký túc xá thông minh
            </div>
          </div>
        </div>

        {/* Login Form Section */}
        <div className="login-form-section">
          <div className="login-form-wrapper">
            <Title level={2} className="login-form-title">
              Đăng nhập
            </Title>
            <Text type="secondary" className="login-form-subtitle">
              Chào mừng trở lại! Vui lòng đăng nhập để tiếp tục.
            </Text>

            <Form
              name="login"
              className="login-form"
              layout="vertical"
              onFinish={handleForm}
              autoComplete="off"
              requiredMark={false}
              size="large"
            >
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Vui lòng nhập email" },
                  { type: "email", message: "Email không hợp lệ" },
                ]}
              >
                <Input
                  prefix={
                    <MailOutlined style={{ color: "rgba(0,0,0,0.25)" }} />
                  }
                  placeholder="admin@idorm.vn"
                  id="email-input"
                />
              </Form.Item>

              <Form.Item
                label="Mật khẩu"
                name="password"
                rules={[
                  { required: true, message: "Vui lòng nhập mật khẩu" },
                  {
                    min: 6,
                    message: "Mật khẩu phải có ít nhất 6 ký tự",
                  },
                ]}
              >
                <Input.Password
                  prefix={
                    <LockOutlined style={{ color: "rgba(0,0,0,0.25)" }} />
                  }
                  placeholder="Nhập mật khẩu"
                  id="password-input"
                />
              </Form.Item>

              <Form.Item name="remember" valuePropName="checked">
                <Checkbox>Ghi nhớ đăng nhập</Checkbox>
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  loading={loading}
                  id="login-submit-btn"
                >
                  Đăng nhập
                </Button>
              </Form.Item>
            </Form>

            <div style={{ textAlign: "center", marginTop: 24 }}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                © 2026 iDorm - Binh Dinh Software
              </Text>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Page;
