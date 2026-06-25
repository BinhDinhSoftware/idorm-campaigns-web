import React from "react";
import { Table, Tag, Tooltip, Space, Button, Popconfirm, Image } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import dayjs from "dayjs";
import { FirestoreBanner } from "@/types/firestore";

interface BannerTableProps {
  data: FirestoreBanner[];
  loading: boolean;
  pg: TablePaginationConfig;
  setPg: (pg: TablePaginationConfig) => void;
  onEdit: (record: FirestoreBanner) => void;
  onDelete: (id: string) => void;
}

const statusCfg: Record<string, { color: string; label: string }> = {
  active: { color: "green", label: "Hiển thị" },
  inactive: { color: "default", label: "Ẩn" },
};

export const BannerTable: React.FC<BannerTableProps> = ({
  data,
  loading,
  pg,
  setPg,
  onEdit,
  onDelete,
}) => {
  const columns: ColumnsType<FirestoreBanner> = [
    {
      title: "Mã",
      dataIndex: "id",
      key: "id",
      width: 150,
      ellipsis: true,
      render: (id: string) => <Tooltip title={id}><code>{id.slice(0, 8)}...</code></Tooltip>
    },
    {
      title: "Hình ảnh",
      dataIndex: "imageUrl",
      key: "img",
      width: 140,
      render: (url: string) => (
        <Image
          src={url}
          alt="Banner"
          width={120}
          height={40}
          style={{ borderRadius: 6, objectFit: "cover" }}
          fallback="https://placehold.co/120x40/f0f0f0/999?text=No+Image"
        />
      )
    },
    { title: "Tiêu đề", dataIndex: "title", key: "title", ellipsis: true },
    { title: "Badge", dataIndex: "badgeText", key: "badge", width: 120, render: (txt: string) => <Tag color="blue">{txt}</Tag> },
    { title: "Trạng thái", dataIndex: "status", key: "status", width: 110, render: (s: "active" | "inactive") => <Tag color={statusCfg[s]?.color}>{statusCfg[s]?.label}</Tag> },
    { title: "Thứ tự", dataIndex: "sort", key: "sort", width: 90, align: "center", sorter: (a, b) => a.sort - b.sort },
    { title: "Lượt xem", dataIndex: "views", key: "views", width: 110, align: "right", sorter: (a, b) => a.views - b.views, render: (v: number) => (v ?? 0).toLocaleString("vi-VN") },
    { title: "Lượt click", dataIndex: "clicks", key: "clicks", width: 100, align: "right", sorter: (a, b) => a.clicks - b.clicks, render: (v: number) => (v ?? 0).toLocaleString("vi-VN") },
    {
      title: "Kết thúc",
      dataIndex: "endDate",
      key: "end",
      width: 120,
      render: (d: string | null) => d ? dayjs(d).format("DD/MM/YYYY") : <span style={{ color: "#bfbfbf" }}>Không hạn</span>
    },
    {
      title: "Hành động",
      key: "actions",
      width: 100,
      fixed: "right",
      render: (_, r) => (
        <Space size={4}>
          <Tooltip title="Sửa">
            <Button type="text" size="small" icon={<EditOutlined />} onClick={() => onEdit(r)} />
          </Tooltip>
          <Popconfirm
            title="Xóa banner?"
            description="Bạn có chắc muốn xóa banner này?"
            onConfirm={() => onDelete(r.id)}
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
          >
            <Tooltip title="Xóa">
              <Button type="text" size="small" danger icon={<DeleteOutlined />} />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      rowKey="id"
      scroll={{ x: 1200 }}
      size="middle"
      loading={loading}
      pagination={{
        ...pg,
        total: data.length,
        showSizeChanger: true,
        showQuickJumper: true,
        pageSizeOptions: ["10", "20", "50"],
        showTotal: (t, r) => `${r[0]}-${r[1]} / ${t} banner`,
        onChange: (p, s) => setPg({ current: p, pageSize: s }),
      }}
    />
  );
};
