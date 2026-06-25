import React from "react";
import { Card, Row, Col, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined, FilterOutlined } from "@ant-design/icons";

interface BannerFilterProps {
  search: string;
  setSearch: (value: string) => void;
  statusFilter: string | undefined;
  setStatusFilter: (value: string | undefined) => void;
  onReset: () => void;
  onReload: () => void;
  loading: boolean;
}

export const BannerFilter: React.FC<BannerFilterProps> = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  onReset,
  onReload,
  loading,
}) => {
  return (
    <Card size="small" style={{ marginBottom: 16, borderRadius: 12 }} bordered={false}>
      <Row gutter={[16, 16]} align="middle">
        <Col xs={24} sm={12} md={12}>
          <Input
            placeholder="Tìm kiếm theo tiêu đề, mã hoặc badge..."
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Select
            placeholder="Trạng thái"
            value={statusFilter}
            onChange={setStatusFilter}
            allowClear
            style={{ width: "100%" }}
            suffixIcon={<FilterOutlined />}
            options={[
              { value: "active", label: "Hiển thị" },
              { value: "inactive", label: "Ẩn" },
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
