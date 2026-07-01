import React from "react";
import { Modal, Descriptions, Tag, Image, Space, Button, Divider, Popconfirm } from "antd";
import { CheckCircleOutlined, SyncOutlined, CloseCircleOutlined, ExclamationCircleOutlined, DeleteOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { FirestoreFeedback } from "@/types/firestore";
import { statusCfg } from "./FeedbackTable";

interface FeedbackDetailModalProps {
  open: boolean;
  record: FirestoreFeedback | null;
  submitting: boolean;
  onCancel: () => void;
  onUpdateStatus: (id: string, newStatus: "PENDING" | "PROCESSING" | "RESOLVED" | "REJECTED") => void;
  onDelete: (id: string) => void;
}

export const FeedbackDetailModal: React.FC<FeedbackDetailModalProps> = ({
  open,
  record,
  submitting,
  onCancel,
  onUpdateStatus,
  onDelete,
}) => {
  if (!record) return null;

  const currentStatus = record.status;
  const cfg = statusCfg[currentStatus] || { color: "default", label: currentStatus };

  return (
    <Modal
      open={open}
      title="Chi tiết ý kiến phản hồi"
      onCancel={onCancel}
      width={720}
      footer={[
        <Popconfirm
          key="delete-confirm"
          title="Xóa phản hồi này?"
          description="Hành động này sẽ thực hiện soft-delete bản ghi."
          onConfirm={() => onDelete(record.id)}
          okText="Xóa"
          cancelText="Hủy"
          okButtonProps={{ danger: true }}
        >
          <Button danger icon={<DeleteOutlined />} style={{ float: "left" }}>
            Xóa
          </Button>
        </Popconfirm>,
        <Button key="close" onClick={onCancel}>
          Đóng
        </Button>,
      ]}
    >
      <Divider style={{ margin: "12px 0" }} />

      <Descriptions bordered column={1} size="small">
        <Descriptions.Item label="Mã sinh viên">{record.studentCode}</Descriptions.Item>
        <Descriptions.Item label="Họ và tên">{record.studentName}</Descriptions.Item>
        <Descriptions.Item label="Email">{record.email}</Descriptions.Item>
        <Descriptions.Item label="Thời gian gửi">
          {record.createdAt ? dayjs(record.createdAt).format("DD/MM/YYYY HH:mm:ss") : "-"}
        </Descriptions.Item>
        <Descriptions.Item label="Trạng thái">
          <Tag color={cfg.color} style={{ fontSize: "14px", padding: "2px 8px" }}>
            {cfg.label}
          </Tag>
        </Descriptions.Item>
        {record.updatedAt && record.updatedBy && (
          <Descriptions.Item label="Cập nhật cuối">
            Bởi <strong>{record.updatedBy}</strong> lúc {dayjs(record.updatedAt).format("DD/MM/YYYY HH:mm")}
          </Descriptions.Item>
        )}
      </Descriptions>

      <div style={{ marginTop: 16 }}>
        <h4 style={{ marginBottom: 8 }}>Nội dung phản hồi:</h4>
        <div
          style={{
            background: "#f5f5f5",
            padding: "12px 16px",
            borderRadius: 8,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            fontSize: "14px",
            lineHeight: "1.6",
          }}
        >
          {record.description || <span style={{ color: "#bfbfbf", fontStyle: "italic" }}>Không có nội dung mô tả.</span>}
        </div>
      </div>

      {record.images && record.images.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <h4 style={{ marginBottom: 10 }}>Hình ảnh đính kèm ({record.images.length}):</h4>
          <Image.PreviewGroup>
            <Space size={12} wrap>
              {record.images.map((url, idx) => (
                <div key={idx} style={{ border: "1px solid #d9d9d9", borderRadius: 8, padding: 4, background: "#fff" }}>
                  <Image
                    src={url}
                    alt={`Feedback image ${idx + 1}`}
                    width={100}
                    height={100}
                    style={{ objectFit: "cover", borderRadius: 6 }}
                    fallback="https://placehold.co/100x100/f0f0f0/999?text=Error"
                  />
                </div>
              ))}
            </Space>
          </Image.PreviewGroup>
        </div>
      )}

      <Divider style={{ margin: "20px 0 12px 0" }} />

      <div style={{ background: "#fafafa", padding: 12, borderRadius: 8, border: "1px dashed #d9d9d9" }}>
        <h5 style={{ margin: "0 0 8px 0", color: "#555" }}>Hành động xử lý:</h5>
        <Space size={10} wrap>
          {currentStatus !== "PROCESSING" && currentStatus !== "RESOLVED" && (
            <Button
              type="primary"
              ghost
              icon={<SyncOutlined spin={submitting} />}
              loading={submitting}
              onClick={() => onUpdateStatus(record.id, "PROCESSING")}
            >
              Tiến hành xử lý
            </Button>
          )}

          {currentStatus !== "RESOLVED" && (
            <Button
              type="primary"
              style={{ backgroundColor: "#52c41a", borderColor: "#52c41a" }}
              icon={<CheckCircleOutlined />}
              loading={submitting}
              onClick={() => onUpdateStatus(record.id, "RESOLVED")}
            >
              Hoàn thành giải quyết
            </Button>
          )}

          {currentStatus !== "REJECTED" && (
            <Button
              danger
              icon={<CloseCircleOutlined />}
              loading={submitting}
              onClick={() => onUpdateStatus(record.id, "REJECTED")}
            >
              Từ chối phản hồi
            </Button>
          )}

          {(currentStatus === "RESOLVED" || currentStatus === "REJECTED" || currentStatus === "PROCESSING") && (
            <Button
              type="default"
              icon={<ExclamationCircleOutlined />}
              loading={submitting}
              onClick={() => onUpdateStatus(record.id, "PENDING")}
            >
              Đặt lại Chờ xử lý
            </Button>
          )}
        </Space>
      </div>
    </Modal>
  );
};
