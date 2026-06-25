import React from "react";
import { Table, Tag, Tooltip, Space, Button, Popconfirm, Switch, Image } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import dayjs from "dayjs";
import { FirestorePromotionalAd } from "@/types/firestore";

interface AdTableProps {
  data: FirestorePromotionalAd[];
  loading: boolean;
  pg: TablePaginationConfig;
  setPg: (pg: TablePaginationConfig) => void;
  onEdit: (record: FirestorePromotionalAd) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (checked: boolean, record: FirestorePromotionalAd) => void;
  screenLabels: Record<string, string>;
  posLabels: Record<string, string>;
  posColors: Record<string, string>;
}

const statusCfg: Record<string, { color: string; label: string }> = {
  active: { color: "green", label: "Đang chạy" },
  inactive: { color: "default", label: "Ẩn" },
};

export const AdTable: React.FC<AdTableProps> = ({
  data,
  loading,
  pg,
  setPg,
  onEdit,
  onDelete,
  onToggleStatus,
  screenLabels,
  posLabels,
  posColors,
}) => {
  const columns: ColumnsType<FirestorePromotionalAd> = [
    {
      title: "Mã",
      dataIndex: "id",
      key: "id",
      width: 140,
      ellipsis: true,
      render: (id: string) => <Tooltip title={id}><code>{id.slice(0, 8)}...</code></Tooltip>
    },
    {
      title: "Ảnh quảng cáo",
      dataIndex: "bannerUrl",
      key: "img",
      width: 140,
      render: (url: string) => (
        <Image
          src={url}
          alt="Ad Banner"
          width={120}
          height={50}
          style={{ borderRadius: 6, objectFit: "cover" }}
          fallback="https://placehold.co/120x50/f0f0f0/999?text=No+Image"
        />
      )
    },
    {
      title: "Tiêu đề",
      dataIndex: "title",
      key: "title",
      ellipsis: true,
      render: (t: string | null) => t || <span style={{ color: "#bfbfbf" }}>Không có tiêu đề</span>
    },
    {
      title: "Màn hình",
      dataIndex: "displayScreen",
      key: "screen",
      width: 130,
      render: (scr: string) => <Tag color="geekblue">{screenLabels[scr] ?? scr}</Tag>
    },
    {
      title: "Vị trí",
      dataIndex: "position",
      key: "pos",
      width: 150,
      render: (p: string) => <Tag color={posColors[p] ?? "default"}>{posLabels[p] ?? p}</Tag>
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      width: 110,
      render: (s: string) => <Tag color={statusCfg[s]?.color ?? "default"}>{statusCfg[s]?.label ?? s}</Tag>
    },
    { title: "Thứ tự", dataIndex: "sort", key: "sort", width: 80, align: "center", sorter: (a, b) => a.sort - b.sort },
    { title: "Hiển thị", dataIndex: "views", key: "views", width: 100, align: "right", sorter: (a, b) => a.views - b.views, render: (v: number) => (v ?? 0).toLocaleString("vi-VN") },
    { title: "Clicks", dataIndex: "clicks", key: "clicks", width: 90, align: "right", sorter: (a, b) => a.clicks - b.clicks, render: (v: number) => (v ?? 0).toLocaleString("vi-VN") },
    {
      title: "Kết thúc",
      dataIndex: "endDate",
      key: "end",
      width: 120,
      render: (d: string | null) => d ? dayjs(d).format("DD/MM/YYYY") : <span style={{ color: "#bfbfbf" }}>Không hạn</span>
    },
    {
      title: "Bật/Tắt",
      key: "toggle",
      width: 80,
      align: "center",
      render: (_, r) => (
        <Switch
          size="small"
          checked={r.status === "active"}
          onChange={(checked) => onToggleStatus(checked, r)}
        />
      ),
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
            title="Xóa quảng cáo?"
            description="Bạn có chắc muốn xóa quảng cáo này?"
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
      scroll={{ x: 1400 }}
      size="middle"
      loading={loading}
      pagination={{
        ...pg,
        total: data.length,
        showSizeChanger: true,
        showQuickJumper: true,
        pageSizeOptions: ["10", "20", "50"],
        showTotal: (t, r) => `${r[0]}-${r[1]} / ${t} quảng cáo`,
        onChange: (p, s) => setPg({ current: p, pageSize: s }),
      }}
    />
  );
};
