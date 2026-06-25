import type { ThemeConfig } from "antd";

const theme: ThemeConfig = {
  token: {
    // Primary brand colors
    colorPrimary: "#1677ff",
    colorBgContainer: "#ffffff",
    colorBgLayout: "#f0f2f5",

    // Border
    borderRadius: 8,
    borderRadiusLG: 12,

    // Typography
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    fontSize: 14,

    // Shadows
    boxShadow:
      "0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px 0 rgba(0, 0, 0, 0.02)",
    boxShadowSecondary:
      "0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)",
  },
  components: {
    Layout: {
      siderBg: "#001529",
      headerBg: "#ffffff",
      bodyBg: "#f0f2f5",
      footerBg: "#f0f2f5",
    },
    Menu: {
      darkItemBg: "#001529",
      darkSubMenuItemBg: "#000c17",
      darkItemSelectedBg: "#1677ff",
    },
    Button: {
      primaryShadow: "0 2px 0 rgba(5, 145, 255, 0.1)",
    },
    Card: {
      headerFontSize: 16,
    },
  },
};

export default theme;
