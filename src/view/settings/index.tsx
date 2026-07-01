"use client";
import React, { useState, useEffect } from "react";
import { 
  Row, 
  Col, 
  Button, 
  Card, 
  Typography, 
  Form, 
  Input, 
  Switch, 
  message, 
  Space, 
  Spin 
} from "antd";
import { 
  AndroidOutlined, 
  AppleOutlined, 
  AlertOutlined, 
  SaveOutlined, 
  ReloadOutlined 
} from "@ant-design/icons";
import { getDormSettings, saveDormSettings } from "@/firebase/firestore/service";
import { DormSettings } from "@/types/firestore";
import { useAuthContext } from "@/context/AuthContext";

const { Title, Text } = Typography;

const defaultSettings: DormSettings = {
  androidMinVersion: "1.0.0",
  androidLatestVersion: "1.0.0",
  androidForceUpdate: false,
  iosMinVersion: "1.0.0",
  iosLatestVersion: "1.0.0",
  iosForceUpdate: false,
  maintenanceMode: false,
  maintenanceMessage: "Hệ thống đang bảo trì định kỳ. Vui lòng quay lại sau.",
  updatedAt: "",
  updatedBy: "",
};

export default function SettingsView() {
  const [form] = Form.useForm();
  const { user } = useAuthContext();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<{ at: string; by: string } | null>(null);

  // Load settings from firestore
  const loadSettings = async () => {
    setLoading(true);
    try {
      const data = await getDormSettings();
      form.resetFields();
      if (data) {
        form.setFieldsValue(data);
        if (data.updatedAt) {
          setLastUpdated({ at: data.updatedAt, by: data.updatedBy });
        }
      } else {
        form.setFieldsValue(defaultSettings);
      }
    } catch (error: any) {
      console.error(error);
      message.error(`Lỗi khi tải cấu hình từ hệ thống: ${error?.message || error}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  // Form submit handler
  const handleFinish = async (values: any) => {
    setSubmitting(true);
    try {
      const userEmail = user?.email || "admin@idorm.vn";
      const payload: Partial<DormSettings> = {
        androidMinVersion: values.androidMinVersion,
        androidLatestVersion: values.androidLatestVersion,
        androidForceUpdate: !!values.androidForceUpdate,
        iosMinVersion: values.iosMinVersion,
        iosLatestVersion: values.iosLatestVersion,
        iosForceUpdate: !!values.iosForceUpdate,
        maintenanceMode: !!values.maintenanceMode,
        maintenanceMessage: values.maintenanceMessage || "",
      };

      await saveDormSettings(payload, userEmail);
      message.success("Lưu cấu hình hệ thống thành công!");
      
      setLastUpdated({
        at: new Date().toISOString(),
        by: userEmail
      });
    } catch (error: any) {
      console.error(error);
      message.error(`Lỗi khi lưu cấu hình: ${error?.message || error}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      <Spin spinning={loading} size="large" tip="Đang tải cấu hình...">
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={4} style={{ margin: 0 }}>
            Cấu hình Hệ thống (Dorm Settings)
          </Title>
          {lastUpdated && (
            <Text type="secondary" style={{ fontSize: 12 }}>
              Cập nhật lần cuối lúc: {new Date(lastUpdated.at).toLocaleString("vi-VN")} bởi {lastUpdated.by}
            </Text>
          )}
        </Col>
        <Col>
          <Button 
            icon={<ReloadOutlined />} 
            onClick={loadSettings}
            disabled={submitting}
            style={{ marginRight: 8 }}
          >
            Làm mới
          </Button>
        </Col>
      </Row>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={defaultSettings}
      >
        <Row gutter={[24, 24]}>
          {/* Android Card Settings */}
          <Col xs={24} md={12}>
            <Card 
              title={
                <Space>
                  <AndroidOutlined style={{ color: "#3DDC84", fontSize: 20 }} />
                  <span>Ứng dụng Android</span>
                </Space>
              } 
              bordered={false} 
              style={{ borderRadius: 12, height: "100%", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
            >
              <Form.Item
                label="Phiên bản tối thiểu yêu cầu (Min Version)"
                name="androidMinVersion"
                rules={[
                  { required: true, message: "Vui lòng nhập phiên bản tối thiểu!" },
                  { pattern: /^\d+(\.\d+)*$/, message: "Nhập đúng định dạng phiên bản (VD: 8, 1.0.0)" }
                ]}
              >
                <Input placeholder="Ví dụ: 1.0.0" />
              </Form.Item>

              <Form.Item
                label="Phiên bản mới nhất (Latest Version)"
                name="androidLatestVersion"
                rules={[
                  { required: true, message: "Vui lòng nhập phiên bản mới nhất!" },
                  { pattern: /^\d+(\.\d+)*$/, message: "Nhập đúng định dạng phiên bản (VD: 8, 1.0.2)" }
                ]}
              >
                <Input placeholder="Ví dụ: 1.0.0" />
              </Form.Item>

              <Form.Item
                label="Bắt buộc cập nhật khi có bản mới"
                name="androidForceUpdate"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Card>
          </Col>

          {/* iOS Card Settings */}
          <Col xs={24} md={12}>
            <Card 
              title={
                <Space>
                  <AppleOutlined style={{ color: "#000000", fontSize: 20 }} />
                  <span>Ứng dụng iOS</span>
                </Space>
              } 
              bordered={false} 
              style={{ borderRadius: 12, height: "100%", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
            >
              <Form.Item
                label="Phiên bản tối thiểu yêu cầu (Min Version)"
                name="iosMinVersion"
                rules={[
                  { required: true, message: "Vui lòng nhập phiên bản tối thiểu!" },
                  { pattern: /^\d+(\.\d+)*$/, message: "Nhập đúng định dạng phiên bản (VD: 8, 1.0.0)" }
                ]}
              >
                <Input placeholder="Ví dụ: 1.0.0" />
              </Form.Item>

              <Form.Item
                label="Phiên bản mới nhất (Latest Version)"
                name="iosLatestVersion"
                rules={[
                  { required: true, message: "Vui lòng nhập phiên bản mới nhất!" },
                  { pattern: /^\d+(\.\d+)*$/, message: "Nhập đúng định dạng phiên bản (VD: 8, 1.0.2)" }
                ]}
              >
                <Input placeholder="Ví dụ: 1.0.0" />
              </Form.Item>

              <Form.Item
                label="Bắt buộc cập nhật khi có bản mới"
                name="iosForceUpdate"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Card>
          </Col>

          {/* System Maintenance Settings */}
          <Col span={24}>
            <Card 
              title={
                <Space>
                  <AlertOutlined style={{ color: "#faad14", fontSize: 20 }} />
                  <span>Trạng thái bảo trì hệ thống</span>
                </Space>
              } 
              bordered={false} 
              style={{ borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
            >
              <Form.Item
                label="Kích hoạt chế độ bảo trì ứng dụng"
                name="maintenanceMode"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>

              <Form.Item
                noStyle
                shouldUpdate={(prevValues, currentValues) => prevValues.maintenanceMode !== currentValues.maintenanceMode}
              >
                {({ getFieldValue }) => (
                  <Form.Item
                    label="Lời nhắn bảo trì"
                    name="maintenanceMessage"
                    rules={[
                      {
                        validator: (_, value) => {
                          if (getFieldValue("maintenanceMode") && !value) {
                            return Promise.reject(new Error("Vui lòng nhập lời nhắn bảo trì để thông báo cho người dùng!"));
                          }
                          return Promise.resolve();
                        }
                      }
                    ]}
                  >
                    <Input.TextArea 
                      rows={3} 
                      placeholder="Nhập thông điệp bảo trì sẽ hiển thị trên ứng dụng của người dùng..." 
                    />
                  </Form.Item>
                )}
              </Form.Item>
            </Card>
          </Col>
        </Row>

        <div style={{ marginTop: 24, textAlign: "right" }}>
          <Button 
            type="primary" 
            htmlType="submit" 
            icon={<SaveOutlined />} 
            loading={submitting}
            size="large"
            style={{ borderRadius: 8 }}
          >
            Lưu cấu hình
          </Button>
        </div>
      </Form>
      </Spin>
    </div>
  );
}
