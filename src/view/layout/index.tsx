"use client";
import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Layout, Menu, Button, Avatar, Dropdown, Typography, theme } from "antd";
import type { MenuProps } from "antd";
import {
  PictureOutlined,
  SoundOutlined,
  CommentOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import AuthGuard from "@/components/AuthGuard";
import { useAuthContext } from "@/context/AuthContext";

const { Header, Sider, Content, Footer } = Layout;
const { Text } = Typography;

// Sidebar menu items
const menuItems: MenuProps["items"] = [
  {
    key: "/admin/banners",
    icon: <PictureOutlined />,
    label: "Banners",
  },
  {
    key: "/admin/ads",
    icon: <SoundOutlined />,
    label: "Quảng cáo & Popup",
  },
  {
    key: "/admin/feedbacks",
    icon: <CommentOutlined />,
    label: "Ý kiến phản hồi",
  },
  {
    type: "divider",
  },
  {
    key: "/admin/settings",
    icon: <SettingOutlined />,
    label: "Cài đặt",
  },
];

interface AdminLayoutViewProps {
  children: React.ReactNode;
}

export default function AdminLayoutView({ children }: AdminLayoutViewProps) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user, signOut } = useAuthContext();
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  // Handle menu click navigation
  const handleMenuClick: MenuProps["onClick"] = (e) => {
    router.push(e.key);
  };

  // Handle user logout
  const handleLogout = async () => {
    await signOut();
    router.push("/signin");
  };

  // User dropdown menu
  const userMenuItems: MenuProps["items"] = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: "Thông tin tài khoản",
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Đăng xuất",
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <AuthGuard>
      <Layout className="admin-layout">
        {/* Sidebar */}
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          className="admin-sider"
          breakpoint="lg"
          onBreakpoint={(broken) => {
            if (broken) setCollapsed(true);
          }}
          style={{
            overflow: "auto",
            height: "100vh",
            position: "fixed",
            left: 0,
            top: 0,
            bottom: 0,
          }}
        >
          {/* Logo */}
          <div className="admin-sider-logo">
            <h2>{collapsed ? "iD" : "iDorm Admin"}</h2>
          </div>

          {/* Navigation Menu */}
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[pathname]}
            items={menuItems}
            onClick={handleMenuClick}
          />
        </Sider>

        {/* Main Layout */}
        <Layout
          style={{
            marginLeft: collapsed ? 80 : 200,
            transition: "margin-left 0.2s",
          }}
        >
          {/* Header */}
          <Header className="admin-header">
            <div className="admin-header-left">
              <Button
                type="text"
                icon={
                  collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />
                }
                onClick={() => setCollapsed(!collapsed)}
                style={{ fontSize: 16, width: 40, height: 40 }}
                id="sidebar-toggle-btn"
              />
            </div>

            <div className="admin-header-right">
              <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    cursor: "pointer",
                    padding: "4px 8px",
                    borderRadius: 8,
                    transition: "background 0.2s",
                  }}
                  id="user-dropdown"
                >
                  <Avatar
                    style={{ backgroundColor: "#1677ff" }}
                    icon={<UserOutlined />}
                    size="small"
                  />
                  <Text
                    style={{ maxWidth: 150 }}
                    ellipsis
                  >
                    {user?.email || "Admin"}
                  </Text>
                </div>
              </Dropdown>
            </div>
          </Header>

          {/* Content */}
          <Content className="admin-content">{children}</Content>

          {/* Footer */}
          <Footer className="admin-footer">
            iDorm Admin ©{new Date().getFullYear()} - Binh Dinh Software
          </Footer>
        </Layout>
      </Layout>
    </AuthGuard>
  );
}
