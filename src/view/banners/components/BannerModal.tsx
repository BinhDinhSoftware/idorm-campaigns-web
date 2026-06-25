import React from "react";
import { Modal, Form, Row, Col, Input, InputNumber, Select, DatePicker } from "antd";
import type { FormInstance } from "antd";
import { FirestoreBanner } from "@/types/firestore";

const { TextArea } = Input;

interface BannerModalProps {
  open: boolean;
  editingRecord: FirestoreBanner | null;
  submitting: boolean;
  onCancel: () => void;
  onFinish: (values: any) => void;
  form: FormInstance;
}

export const BannerModal: React.FC<BannerModalProps> = ({
  open,
  editingRecord,
  submitting,
  onCancel,
  onFinish,
  form,
}) => {
  return (
    <Modal
      title={editingRecord ? "Cập nhật Banner" : "Thêm Banner mới"}
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={submitting}
      destroyOnClose
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        style={{ marginTop: 16 }}
      >
        <Row gutter={16}>
          <Col span={16}>
            <Form.Item
              name="title"
              label="Tiêu đề banner"
              rules={[{ required: true, message: "Vui lòng nhập tiêu đề" }]}
            >
              <Input placeholder="Nhập tiêu đề banner" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="badgeText"
              label="Badge hiển thị"
              rules={[{ required: true, message: "Vui lòng nhập Badge" }]}
            >
              <Input placeholder="VD: THÔNG BÁO, SỰ KIỆN" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="imageUrl"
          label="Địa chỉ ảnh banner (Image URL)"
          rules={[
            { required: true, message: "Vui lòng nhập URL hình ảnh" },
            { type: "url", message: "Địa chỉ ảnh phải là link URL hợp lệ" }
          ]}
        >
          <Input placeholder="Nhập link ảnh (https://...)" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Mô tả chi tiết"
          rules={[{ required: true, message: "Vui lòng nhập mô tả" }]}
        >
          <TextArea rows={4} placeholder="Nhập mô tả cho banner" />
        </Form.Item>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="sort"
              label="Thứ tự hiển thị"
              rules={[{ required: true, message: "Vui lòng nhập thứ tự" }]}
            >
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="status"
              label="Trạng thái"
              rules={[{ required: true, message: "Vui lòng chọn trạng thái" }]}
            >
              <Select
                options={[
                  { value: "active", label: "Hiển thị" },
                  { value: "inactive", label: "Ẩn" }
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="endDate"
              label="Ngày kết thúc hiển thị"
            >
              <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" placeholder="Không thời hạn" />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};
