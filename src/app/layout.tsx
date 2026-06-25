import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { AuthContextProvider } from "@/context/AuthContext";
import theme from "@/theme/theme";
import "./globals.css";

// Metadata for the application
export const metadata = {
  title: "iDorm Admin - Quản lý chiến dịch",
  description:
    "Hệ thống quản lý chiến dịch quảng cáo và banner cho ứng dụng iDorm",
};

// Root layout component for the application
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head />
      <body>
        <AntdRegistry>
          <ConfigProvider theme={theme}>
            {/* Wrap the children with the AuthContextProvider to provide authentication context */}
            <AuthContextProvider>{children}</AuthContextProvider>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
