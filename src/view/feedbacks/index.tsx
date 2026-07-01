"use client";
import React, { useState, useEffect, useMemo } from "react";
import { Row, Col, Typography, Card, message } from "antd";
import type { TablePaginationConfig } from "antd/es/table";
import dayjs from "dayjs";
import { getFeedbacks, updateFeedbackStatus, deleteFeedback } from "@/firebase/firestore/service";
import { FirestoreFeedback } from "@/types/firestore";
import { useAuthContext } from "@/context/AuthContext";
import { FeedbackFilter } from "./components/FeedbackFilter";
import { FeedbackTable } from "./components/FeedbackTable";
import { FeedbackDetailModal } from "./components/FeedbackDetailModal";

const { Title } = Typography;

export default function FeedbacksView() {
  const [data, setData] = useState<FirestoreFeedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>();
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null] | null>(null);
  const [pg, setPg] = useState<TablePaginationConfig>({ current: 1, pageSize: 10 });

  const [selectedFeedback, setSelectedFeedback] = useState<FirestoreFeedback | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { user } = useAuthContext();

  // Load data from Firestore
  const loadData = async () => {
    setLoading(true);
    try {
      const feedbacks = await getFeedbacks();
      setData(feedbacks);
    } catch (error) {
      message.error("Lỗi khi tải danh sách phản hồi");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const dateFilterFn = useMemo(() => {
    if (!dateRange || !dateRange[0] || !dateRange[1]) return null;
    const start = dateRange[0].startOf("day");
    const end = dateRange[1].endOf("day");
    return (createdAtStr: string) => {
      if (!createdAtStr) return false;
      const d = dayjs(createdAtStr);
      return (d.isAfter(start) || d.isSame(start)) && (d.isBefore(end) || d.isSame(end));
    };
  }, [dateRange]);

  const filtered = useMemo(() => {
    return data.filter((item) => {
      const matchSearch =
        !search ||
        (item.studentName && item.studentName.toLowerCase().includes(search.toLowerCase())) ||
        (item.studentCode && item.studentCode.toLowerCase().includes(search.toLowerCase())) ||
        (item.email && item.email.toLowerCase().includes(search.toLowerCase())) ||
        (item.description && item.description.toLowerCase().includes(search.toLowerCase()));

      const matchStatus = !statusFilter || item.status === statusFilter;

      const matchDate = dateFilterFn ? dateFilterFn(item.createdAt) : true;

      return matchSearch && matchStatus && matchDate;
    });
  }, [data, search, statusFilter, dateFilterFn]);

  const reset = () => {
    setSearch("");
    setStatusFilter(undefined);
    setDateRange(null);
    setPg({ current: 1, pageSize: 10 });
  };

  const handleView = (record: FirestoreFeedback) => {
    setSelectedFeedback(record);
    setDetailOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteFeedback(id);
      message.success("Xóa phản hồi thành công");
      setDetailOpen(false);
      setSelectedFeedback(null);
      loadData();
    } catch (error) {
      message.error("Lỗi khi xóa phản hồi");
    }
  };

  const handleUpdateStatus = async (
    id: string,
    newStatus: "PENDING" | "PROCESSING" | "RESOLVED" | "REJECTED"
  ) => {
    setSubmitting(true);
    try {
      const adminEmail = user?.email || "Admin";
      await updateFeedbackStatus(id, newStatus, adminEmail);
      message.success("Cập nhật trạng thái thành công");
      
      // Update local detailed record view in modal
      if (selectedFeedback && selectedFeedback.id === id) {
        setSelectedFeedback({
          ...selectedFeedback,
          status: newStatus,
          updatedAt: new Date().toISOString(),
          updatedBy: adminEmail,
        });
      }

      loadData();
    } catch (error) {
      message.error("Đã xảy ra lỗi khi cập nhật trạng thái");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={4} style={{ margin: 0 }}>
            Quản lý Ý kiến phản hồi
          </Title>
        </Col>
      </Row>

      <FeedbackFilter
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        dateRange={dateRange}
        setDateRange={setDateRange}
        onReset={reset}
        onReload={loadData}
        loading={loading}
      />

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <FeedbackTable
          data={filtered}
          loading={loading}
          pg={pg}
          setPg={setPg}
          onView={handleView}
          onDelete={handleDelete}
        />
      </Card>

      <FeedbackDetailModal
        open={detailOpen}
        record={selectedFeedback}
        submitting={submitting}
        onCancel={() => {
          setDetailOpen(false);
          setSelectedFeedback(null);
        }}
        onUpdateStatus={handleUpdateStatus}
        onDelete={handleDelete}
      />
    </div>
  );
}
