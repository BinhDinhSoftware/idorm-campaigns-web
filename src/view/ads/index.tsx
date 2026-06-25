"use client";
import React, { useState, useEffect, useMemo } from "react";
import { Row, Col, Button, Card, Typography, Form, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import type { TablePaginationConfig } from "antd/es/table";
import dayjs from "dayjs";
import { getPromotionalAds, savePromotionalAd, deletePromotionalAd } from "@/firebase/firestore/service";
import { FirestorePromotionalAd } from "@/types/firestore";
import { AdFilter } from "./components/AdFilter";
import { AdTable } from "./components/AdTable";
import { AdModal } from "./components/AdModal";

const { Title } = Typography;

const SCREEN_OPTIONS = [
  { value: "home", label: "Trang chủ" },
  { value: "room_detail", label: "Chi tiết phòng" },
  { value: "invoice_list", label: "Danh sách hóa đơn" },
  { value: "bill_detail", label: "Chi tiết hóa đơn" },
  { value: "notification_list", label: "Danh sách thông báo" },
  { value: "profile", label: "Trang cá nhân" },
];

const screenLabels: Record<string, string> = {
  home: "Trang chủ",
  room_detail: "Chi tiết phòng",
  invoice_list: "Danh sách hóa đơn",
  bill_detail: "Chi tiết hóa đơn",
  notification_list: "Danh sách thông báo",
  profile: "Trang cá nhân",
};

const posLabels: Record<string, string> = {
  top: "Đầu trang (Top)",
  middle: "Giữa trang (Middle)",
  bottom: "Cuối trang (Bottom)",
  popup: "Popup chiến dịch (Popup)",
};

const posColors: Record<string, string> = {
  top: "blue",
  middle: "cyan",
  bottom: "orange",
  popup: "purple",
};

export default function AdsView() {
  const [data, setData] = useState<FirestorePromotionalAd[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>();
  const [positionFilter, setPositionFilter] = useState<string>();
  const [screenFilter, setScreenFilter] = useState<string>();
  const [pg, setPg] = useState<TablePaginationConfig>({ current: 1, pageSize: 10 });

  // Modal form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<FirestorePromotionalAd | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  // Load data from Firestore
  const loadData = async () => {
    setLoading(true);
    try {
      const allAds = await getPromotionalAds();
      setData(allAds);
    } catch (error) {
      message.error("Lỗi khi tải danh sách quảng cáo");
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
        (item.title && item.title.toLowerCase().includes(search.toLowerCase())) ||
        item.id.toLowerCase().includes(search.toLowerCase());

      const matchStatus = !statusFilter || item.status === statusFilter;
      const matchPosition = !positionFilter || item.position === positionFilter;
      const matchScreen = !screenFilter || item.displayScreen === screenFilter;

      return matchSearch && matchStatus && matchPosition && matchScreen;
    });
  }, [data, search, statusFilter, positionFilter, screenFilter]);

  const reset = () => {
    setSearch("");
    setStatusFilter(undefined);
    setPositionFilter(undefined);
    setScreenFilter(undefined);
    setPg({ current: 1, pageSize: 10 });
  };

  const handleAdd = () => {
    setEditingRecord(null);
    form.resetFields();
    form.setFieldsValue({
      displayScreen: "home",
      position: "middle",
      status: "active",
      sort: 0,
      overlay: 40,
      actionText: "Xem ngay",
      actionTextPosition: "START",
      actionStyle: "DEFAULT",
    });
    setIsModalOpen(true);
  };

  const handleEdit = (record: FirestorePromotionalAd) => {
    setEditingRecord(record);
    form.resetFields();
    form.setFieldsValue({
      displayScreen: record.displayScreen,
      position: record.position,
      title: record.title,
      description: record.description,
      bannerUrl: record.bannerUrl,
      urlRedirect: record.urlRedirect,
      actionText: record.actionText,
      actionTextPosition: record.actionTextPosition,
      actionStyle: record.actionStyle,
      sort: record.sort,
      gradientStart: record.gradientStart,
      gradientEnd: record.gradientEnd,
      overlay: record.overlay,
      status: record.status,
      dates: record.startDate && record.endDate ? [dayjs(record.startDate), dayjs(record.endDate)] : null,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deletePromotionalAd(id);
      message.success("Xóa quảng cáo thành công");
      loadData();
    } catch (error) {
      message.error("Lỗi khi xóa quảng cáo");
    }
  };

  const handleToggleStatus = async (checked: boolean, record: FirestorePromotionalAd) => {
    try {
      await savePromotionalAd({
        ...record,
        status: checked ? "active" : "inactive"
      });
      message.success(`Đã ${checked ? "bật" : "tắt"} hiển thị quảng cáo`);
      loadData();
    } catch (error) {
      console.error("Toggle status error:", error);
      message.error("Lỗi khi cập nhật trạng thái");
    }
  };

  const handleFinish = async (values: any) => {
    setSubmitting(true);
    try {
      const dates = values.dates;
      const startDate = dates && dates[0] ? dates[0].toISOString() : null;
      const endDate = dates && dates[1] ? dates[1].toISOString() : null;

      const isPopup = values.position === "popup";

      const payload: Partial<FirestorePromotionalAd> & { id?: string } = {
        displayScreen: values.displayScreen,
        position: values.position,
        title: values.title || null,
        description: values.description || null,
        bannerUrl: values.bannerUrl,
        urlRedirect: values.urlRedirect || null,
        actionText: isPopup ? (values.actionText || "Xem ngay") : (values.actionText || "Xem ngay"),
        actionTextPosition: isPopup ? (values.actionTextPosition || "START") : (values.actionTextPosition || "START"),
        actionStyle: isPopup ? (values.actionStyle || "DEFAULT") : (values.actionStyle || "DEFAULT"),
        sort: values.sort,
        gradientStart: isPopup ? null : (values.gradientStart || null),
        gradientEnd: isPopup ? null : (values.gradientEnd || null),
        overlay: isPopup ? 0 : values.overlay,
        status: values.status,
        startDate,
        endDate,
      };

      if (editingRecord) {
        payload.id = editingRecord.id;
      }

      await savePromotionalAd(payload);
      message.success(editingRecord ? "Cập nhật quảng cáo thành công" : "Thêm quảng cáo thành công");
      setIsModalOpen(false);
      loadData();
    } catch (error: any) {
      console.error("[handleFinish] Save error:", error);
      const errMsg = error?.code === "permission-denied"
        ? "Firestore từ chối quyền ghi. Vui lòng kiểm tra Security Rules cho collection 'idorm_promotional_ads'."
        : error?.message || "Lỗi khi lưu quảng cáo";
      message.error(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={4} style={{ margin: 0 }}>
            Quản lý quảng cáo & popup
          </Title>
        </Col>
        <Col>
          <Button type="primary" icon={<PlusOutlined />} id="add-ad-btn" onClick={handleAdd}>
            Thêm quảng cáo/popup
          </Button>
        </Col>
      </Row>

      <AdFilter
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        screenFilter={screenFilter}
        setScreenFilter={setScreenFilter}
        positionFilter={positionFilter}
        setPositionFilter={setPositionFilter}
        onReset={reset}
        onReload={loadData}
        loading={loading}
        screenOptions={SCREEN_OPTIONS}
      />

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <AdTable
          data={filtered}
          loading={loading}
          pg={pg}
          setPg={setPg}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
          screenLabels={screenLabels}
          posLabels={posLabels}
          posColors={posColors}
        />
      </Card>

      <AdModal
        open={isModalOpen}
        editingRecord={editingRecord}
        submitting={submitting}
        onCancel={() => setIsModalOpen(false)}
        onFinish={handleFinish}
        form={form}
        screenOptions={SCREEN_OPTIONS}
      />
    </div>
  );
}
