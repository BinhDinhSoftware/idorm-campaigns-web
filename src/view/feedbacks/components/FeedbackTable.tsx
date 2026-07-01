import React from "react";
import { Table, Tag, Tooltip, Space, Button, Popconfirm } from "antd";
import { EyeOutlined, DeleteOutlined } from "@ant-design/icons";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import dayjs from "dayjs";
import { FirestoreFeedback } from "@/types/firestore";

interface FeedbackTableProps {
  data: FirestoreFeedback[];
  loading: boolean;
  pg: TablePaginationConfig;
  setPg: (pg: TablePaginationConfig) => void;
  onView: (record: FirestoreFeedback) => void;
  onDelete: (id: string) => void;
}

export const statusCfg: Record<string, { color: string; label: string }> = {
  PENDING: { color: "gold", label: "Chờ xử lý" },
  PROCESSING: { color: "blue", label: "Đang xử lý" },
  RESOLVED: { color: "green", label: "Đã giải quyết" },
  REJECTED: { color: "red", label: "Từ chối" },
};

export const FeedbackTable: React.FC<FeedbackTableProps> = ({
  data,
  loading,
  pg,
  setPg,
  onView,
  onDelete,
}) => {
  const columns: ColumnsType<FirestoreFeedback> = [
    {
      title: "Mã SV",
      dataIndex: "studentCode",
      key: "studentCode",
      width: 120,
      sorter: (a, b) => a.studentCode.localeCompare(b.studentCode),
    },
    {
      title: "Họ và tên",
      dataIndex: "studentName",
      key: "studentName",
      width: 180,
      ellipsis: true,
      sorter: (a, b) => a.studentName.localeCompare(b.studentName),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: 220,
      ellipsis: true,
    },
    {
      title: "Nội dung phản hồi",
      dataIndex: "description",
      key: "description",
      ellipsis: true,
      render: (text: string) => text || <span style={{ color: "#bfbfbf", fontStyle: "italic" }}>Không có mô tả</span>,
    },
    {
      title: "Ảnh đính kèm",
      dataIndex: "images",
      key: "images",
      width: 120,
      align: "center",
      render: (images: string[]) => (images && images.length > 0 ? <Tag color="purple">{images.length} ảnh</Tag> : "Không"),
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      width: 140,
      render: (s: "PENDING" | "PROCESSING" | "RESOLVED" | "REJECTED") => {
        const cfg = statusCfg[s] || { color: "default", label: s };
        return <Tag color={cfg.color}>{cfg.label}</Tag>;
      },
    },
    {
      title: "Thời gian gửi",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 160,
      sorter: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      render: (d: string) => (d ? dayjs(d).format("DD/MM/YYYY HH:mm") : "-"),
    },
    {
      title: "Hành động",
      key: "actions",
      width: 100,
      fixed: "right",
      render: (_, r) => (
        <Space size={4}>
          <Tooltip title="Xem chi tiết">
            <Button type="text" size="small" icon={<EyeOutlined />} onClick={() => onView(r)} />
          </Tooltip>
          <Popconfirm
            title="Xóa phản hồi?"
            description="Bạn có chắc muốn xóa phản hồi này?"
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
        showTotal: (t, r) => `${r[0]}-${r[1]} / ${t} phản hồi`,
        onChange: (p, s) => setPg({ current: p, pageSize: s }),
      }}
    />
  );
};
