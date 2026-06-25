import React from "react";
import { Modal, Form, Row, Col, Input, Select, InputNumber, DatePicker, Slider } from "antd";
import type { FormInstance } from "antd";
import { FirestorePromotionalAd } from "@/types/firestore";

const { RangePicker } = DatePicker;

interface AdModalProps {
  open: boolean;
  editingRecord: FirestorePromotionalAd | null;
  submitting: boolean;
  onCancel: () => void;
  onFinish: (values: any) => void;
  form: FormInstance;
  screenOptions: Array<{ value: string; label: string }>;
}

const GRADIENT_PRESETS = [
  { label: "Cam Hoàng Hôn (Sunset)", start: "#F57C00", end: "#E65100" },
  { label: "Xanh Đại Dương (Ocean Blue)", start: "#1976D2", end: "#0288D1" },
  { label: "Xanh Sinh Thái (Emerald Green)", start: "#388E3C", end: "#2E7D32" },
  { label: "Tím Hoàng Gia (Royal Purple)", start: "#7B1FA2", end: "#512DA8" },
  { label: "Xám Tối Giản (Sleek Slate)", start: "#455A64", end: "#37474F" },
];

export const AdModal: React.FC<AdModalProps> = ({
  open,
  editingRecord,
  submitting,
  onCancel,
  onFinish,
  form,
  screenOptions,
}) => {
  const formPosition = Form.useWatch("position", form);

  return (
    <Modal
      title={
        editingRecord
          ? formPosition === "popup"
            ? "Cập nhật Popup Chiến dịch"
            : "Cập nhật Quảng cáo"
          : formPosition === "popup"
          ? "Thêm Popup Chiến dịch mới"
          : "Thêm Quảng cáo mới"
      }
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={submitting}
      destroyOnClose
      width={700}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        style={{ marginTop: 16 }}
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="displayScreen"
              label="Màn hình hiển thị"
              rules={[{ required: true, message: "Vui lòng chọn màn hình hiển thị" }]}
            >
              <Select options={screenOptions} placeholder="Chọn màn hình" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="position"
              label="Vị trí hiển thị"
              rules={[{ required: true, message: "Vui lòng chọn vị trí" }]}
            >
              <Select
                options={[
                  { value: "top", label: "Đầu trang (Top)" },
                  { value: "middle", label: "Giữa trang (Middle)" },
                  { value: "bottom", label: "Cuối trang (Bottom)" },
                  { value: "popup", label: "Popup chiến dịch (Popup)" }
                ]}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="title"
              label={formPosition === "popup" ? "Tên chiến dịch / Tiêu đề hiển thị" : "Tiêu đề quảng cáo (Không bắt buộc)"}
              rules={formPosition === "popup" ? [{ required: true, message: "Vui lòng nhập tên chiến dịch" }] : []}
            >
              <Input placeholder={formPosition === "popup" ? "Nhập tên chiến dịch" : "Nhập tiêu đề hiển thị"} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="description"
              label="Mô tả phụ (Không bắt buộc)"
            >
              <Input placeholder="Nhập mô tả phụ ngắn" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="bannerUrl"
          label={formPosition === "popup" ? "Địa chỉ ảnh Popup (Banner URL)" : "Địa chỉ ảnh quảng cáo (Banner URL)"}
          rules={[
            { required: true, message: "Vui lòng nhập URL hình ảnh" },
            { type: "url", message: "Địa chỉ ảnh phải là URL hợp lệ" }
          ]}
        >
          <Input placeholder="Nhập link ảnh (https://...)" />
        </Form.Item>

        <Form.Item
          name="urlRedirect"
          label={formPosition === "popup" ? "Link chuyển hướng khi click ảnh (URL Redirect - Tùy chọn)" : "Link chuyển hướng khi click (URL Redirect - Tùy chọn)"}
          rules={[{ type: "url", message: "Link chuyển hướng phải là URL hợp lệ" }]}
        >
          <Input placeholder="Nhập link web chuyển hướng khi click (https://...)" />
        </Form.Item>

        {formPosition !== "popup" && (
          <>
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name="actionText"
                  label="Chữ hiển thị trên Button"
                >
                  <Input placeholder="VD: Đăng ký ngay, Xem thêm" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="actionTextPosition"
                  label="Vị trí Button"
                >
                  <Select
                    options={[
                      { value: "START", label: "Trái (START)" },
                      { value: "CENTER", label: "Giữa (CENTER)" },
                      { value: "END", label: "Phải (END)" }
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="actionStyle"
                  label="Kiểu Button"
                >
                  <Select
                    options={[
                      { value: "DEFAULT", label: "Mặc định (DEFAULT)" },
                      { value: "OUTLINE", label: "Viền (OUTLINE)" }
                    ]}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="gradientPreset"
              label="Mẫu màu Gradient nhanh"
            >
              <Select
                placeholder="Chọn mẫu màu có sẵn hoặc tùy chỉnh"
                allowClear
                onChange={(val) => {
                  const selected = GRADIENT_PRESETS.find(p => p.label === val);
                  if (selected) {
                    form.setFieldsValue({
                      gradientStart: selected.start,
                      gradientEnd: selected.end,
                    });
                  } else {
                    form.setFieldsValue({
                      gradientStart: null,
                      gradientEnd: null,
                    });
                  }
                }}
                options={GRADIENT_PRESETS.map(p => ({
                  value: p.label,
                  label: (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div
                        style={{
                          width: 24,
                          height: 12,
                          borderRadius: 3,
                          background: `linear-gradient(90deg, ${p.start}, ${p.end})`
                        }}
                      />
                      <span>{p.label} (<code>{p.start}</code> → <code>{p.end}</code>)</span>
                    </div>
                  )
                }))}
              />
            </Form.Item>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="gradientStart"
                  label="Màu gradient bắt đầu (Hex code - Tùy chọn)"
                >
                  <Input placeholder="VD: #F57C00" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="gradientEnd"
                  label="Màu gradient kết thúc (Hex code - Tùy chọn)"
                >
                  <Input placeholder="VD: #E65100" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="overlay"
              label="Độ mờ Overlay ảnh (%)"
            >
              <Slider min={0} max={100} marks={{ 0: "0%", 40: "40%", 100: "100%" }} />
            </Form.Item>
          </>
        )}

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="sort"
              label={formPosition === "popup" ? "Độ ưu tiên hiển thị (Sort)" : "Thứ tự hiển thị (Sort)"}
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
                  { value: "active", label: "Đang chạy" },
                  { value: "inactive", label: "Tắt/Ẩn" }
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="dates"
              label={formPosition === "popup" ? "Thời gian chạy chiến dịch" : "Thời gian hiển thị"}
            >
              <RangePicker style={{ width: "100%" }} format="DD/MM/YYYY" placeholder={["Bắt đầu", "Kết thúc"]} />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};
