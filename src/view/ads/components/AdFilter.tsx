import React from "react";
import { Card, Row, Col, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined, FilterOutlined } from "@ant-design/icons";

interface AdFilterProps {
  search: string;
  setSearch: (value: string) => void;
  statusFilter: string | undefined;
  setStatusFilter: (value: string | undefined) => void;
  screenFilter: string | undefined;
  setScreenFilter: (value: string | undefined) => void;
  positionFilter: string | undefined;
  setPositionFilter: (value: string | undefined) => void;
  onReset: () => void;
  onReload: () => void;
  loading: boolean;
  screenOptions: Array<{ value: string; label: string }>;
}

export const AdFilter: React.FC<AdFilterProps> = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  screenFilter,
  setScreenFilter,
  positionFilter,
  setPositionFilter,
  onReset,
  onReload,
  loading,
  screenOptions,
}) => {
  return (
    <Card size="small" style={{ marginBottom: 16, borderRadius: 12 }} bordered={false}>
      <Row gutter={[16, 16]} align="middle">
        <Col xs={24} sm={12} md={6}>
          <Input
            placeholder="Tìm kiếm theo tiêu đề..."
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={24} sm={12} md={4}>
          <Select
            placeholder="Trạng thái"
            value={statusFilter}
            onChange={setStatusFilter}
            allowClear
            style={{ width: "100%" }}
            suffixIcon={<FilterOutlined />}
            options={[
              { value: "active", label: "Đang chạy" },
              { value: "inactive", label: "Ẩn" },
            ]}
          />
        </Col>
        <Col xs={24} sm={12} md={4}>
          <Select
            placeholder="Màn hình"
            value={screenFilter}
            onChange={setScreenFilter}
            allowClear
            style={{ width: "100%" }}
            suffixIcon={<FilterOutlined />}
            options={screenOptions}
          />
        </Col>
        <Col xs={24} sm={12} md={4}>
          <Select
            placeholder="Vị trí hiển thị"
            value={positionFilter}
            onChange={setPositionFilter}
            allowClear
            style={{ width: "100%" }}
            suffixIcon={<FilterOutlined />}
            options={[
              { value: "top", label: "Đầu trang (Top)" },
              { value: "middle", label: "Giữa trang (Middle)" },
              { value: "bottom", label: "Cuối trang (Bottom)" },
              { value: "popup", label: "Popup chiến dịch (Popup)" },
            ]}
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Button icon={<ReloadOutlined />} onClick={onReset} style={{ marginRight: 8 }}>
            Đặt lại
          </Button>
          <Button type="default" onClick={onReload} loading={loading}>
            Làm mới
          </Button>
        </Col>
      </Row>
    </Card>
  );
};
