"use client";
import React, { useState, useEffect, useMemo } from "react";
import { Row, Col, Button, Card, Typography, Form, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import type { TablePaginationConfig } from "antd/es/table";
import dayjs from "dayjs";
import { getBanners, saveBanner, deleteBanner } from "@/firebase/firestore/service";
import { FirestoreBanner } from "@/types/firestore";
import { BannerFilter } from "./components/BannerFilter";
import { BannerTable } from "./components/BannerTable";
import { BannerModal } from "./components/BannerModal";

const { Title } = Typography;

export default function BannersView() {
  const [data, setData] = useState<FirestoreBanner[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>();
  const [pg, setPg] = useState<TablePaginationConfig>({ current: 1, pageSize: 10 });

  // Modal form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<FirestoreBanner | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  // Load data from Firestore
  const loadData = async () => {
    setLoading(true);
    try {
      const banners = await getBanners();
      setData(banners);
    } catch (error) {
      message.error("Lỗi khi tải danh sách banner");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = useMemo(() => {
    return data.filter((item) => {
      const matchSearch =
        !search ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase()) ||
        item.badgeText.toLowerCase().includes(search.toLowerCase());

      const matchStatus = !statusFilter || item.status === statusFilter;

      return matchSearch && matchStatus;
    });
  }, [data, search, statusFilter]);

  const reset = () => {
    setSearch("");
    setStatusFilter(undefined);
    setPg({ current: 1, pageSize: 10 });
  };

  const handleAdd = () => {
    setEditingRecord(null);
    form.resetFields();
    form.setFieldsValue({
      status: "active",
      sort: 0,
    });
    setIsModalOpen(true);
  };

  const handleEdit = (record: FirestoreBanner) => {
    setEditingRecord(record);
    form.resetFields();
    form.setFieldsValue({
      title: record.title,
      badgeText: record.badgeText,
      imageUrl: record.imageUrl,
      description: record.description,
      sort: record.sort,
      status: record.status,
      endDate: record.endDate ? dayjs(record.endDate) : null,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBanner(id);
      message.success("Xóa banner thành công");
      loadData();
    } catch (error) {
      message.error("Lỗi khi xóa banner");
    }
  };

  const handleFinish = async (values: any) => {
    setSubmitting(true);
    try {
      const payload: Partial<FirestoreBanner> & { id?: string } = {
        title: values.title,
        badgeText: values.badgeText,
        imageUrl: values.imageUrl,
        description: values.description,
        sort: values.sort,
        status: values.status,
        endDate: values.endDate ? values.endDate.toISOString() : null,
      };

      if (editingRecord) {
        payload.id = editingRecord.id;
      }

      await saveBanner(payload);
      message.success(editingRecord ? "Cập nhật banner thành công" : "Thêm banner thành công");
      setIsModalOpen(false);
      loadData();
    } catch (error) {
      console.error(error);
      message.error("Đã xảy ra lỗi khi lưu banner");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={4} style={{ margin: 0 }}>
            Quản lý banner
          </Title>
        </Col>
        <Col>
          <Button type="primary" icon={<PlusOutlined />} id="add-banner-btn" onClick={handleAdd}>
            Thêm banner
          </Button>
        </Col>
      </Row>

      <BannerFilter
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        onReset={reset}
        onReload={loadData}
        loading={loading}
      />

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <BannerTable
          data={filtered}
          loading={loading}
          pg={pg}
          setPg={setPg}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Card>

      <BannerModal
        open={isModalOpen}
        editingRecord={editingRecord}
        submitting={submitting}
        onCancel={() => setIsModalOpen(false)}
        onFinish={handleFinish}
        form={form}
      />
    </div>
  );
}
