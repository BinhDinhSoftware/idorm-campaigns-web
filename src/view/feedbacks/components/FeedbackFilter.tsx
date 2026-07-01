import React from "react";
import { Card, Row, Col, Input, Select, Button, DatePicker } from "antd";
import { SearchOutlined, ReloadOutlined, FilterOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

interface FeedbackFilterProps {
  search: string;
  setSearch: (value: string) => void;
  statusFilter: string | undefined;
  setStatusFilter: (value: string | undefined) => void;
  dateRange: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null;
  setDateRange: (range: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) => void;
  onReset: () => void;
  onReload: () => void;
  loading: boolean;
}

export const FeedbackFilter: React.FC<FeedbackFilterProps> = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  dateRange,
  setDateRange,
  onReset,
  onReload,
  loading,
}) => {
  return (
    <Card size="small" style={{ marginBottom: 16, borderRadius: 12 }} bordered={false}>
      <Row gutter={[16, 16]} align="middle">
        <Col xs={24} sm={24} md={8} lg={9}>
          <Input
            placeholder="Tìm theo Tên, Mã SV, Email hoặc Nội dung..."
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={24} sm={12} md={5} lg={4}>
          <Select
            placeholder="Trạng thái"
            value={statusFilter}
            onChange={setStatusFilter}
            allowClear
            style={{ width: "100%" }}
            suffixIcon={<FilterOutlined />}
            options={[
              { value: "PENDING", label: "Chờ xử lý" },
              { value: "PROCESSING", label: "Đang xử lý" },
              { value: "RESOLVED", label: "Đã giải quyết" },
              { value: "REJECTED", label: "Từ chối" },
            ]}
          />
        </Col>
        <Col xs={24} sm={12} md={7} lg={7}>
          <RangePicker
            value={dateRange}
            onChange={(dates) => setDateRange(dates ? [dates[0], dates[1]] : null)}
            style={{ width: "100%" }}
            placeholder={["Từ ngày", "Đến ngày"]}
            format="DD/MM/YYYY"
          />
        </Col>
        <Col xs={24} sm={24} md={4} lg={4} style={{ display: "flex", gap: 8 }}>
          <Button icon={<ReloadOutlined />} onClick={onReset} style={{ flex: 1 }}>
            Đặt lại
          </Button>
          <Button type="default" onClick={onReload} loading={loading} style={{ flex: 1 }}>
            Làm mới
          </Button>
        </Col>
      </Row>
    </Card>
  );
};
