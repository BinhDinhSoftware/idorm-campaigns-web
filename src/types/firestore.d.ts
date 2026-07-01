export interface FirestoreBanner {
  id: string;            // Document ID
  title: string;
  description: string;
  badgeText: string;     // Text hiển thị trên badge (VD: "THÔNG BÁO")
  imageUrl: string;
  sort: number;          // Sắp xếp thứ tự hiển thị
  status: "active" | "inactive";
  clicks: number;
  views: number;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface FirestorePromotionalAd {
  id: string;
  displayScreen: string;       // Màn hình hiển thị: "home" | "room_detail" | "invoice_list"
  position: "top" | "middle" | "bottom" | "popup"; // Vị trí hiển thị
  title: string | null;
  description: string | null;
  bannerUrl: string;           // Link ảnh quảng cáo
  urlRedirect: string | null;  // Link chuyển hướng khi click
  actionText: string;          // Chữ hiển thị trên nút bấm (VD: "Đăng ký ngay")
  actionTextPosition: "START" | "CENTER" | "END";
  actionStyle: "DEFAULT" | "OUTLINE";
  sort: number;                // Thứ tự hiển thị (khi có nhiều quảng cáo ở cùng vị trí)
  gradientStart: string | null;// Màu nền gradient bắt đầu (Mã Hex: "#FF5733")
  gradientEnd: string | null;  // Màu nền gradient kết thúc
  overlay: number;             // Độ mờ overlay ảnh (0 - 100)
  status: "active" | "inactive";
  clicks: number;
  views: number;
  startDate: string | null;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface FirestoreFeedback {
  id: string;
  studentCode: string;
  studentName: string;
  email: string;
  description: string;
  images: string[];
  status: "PENDING" | "PROCESSING" | "RESOLVED" | "REJECTED";
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
  deletedAt: string | null;
}

export interface DormSettings {
  androidMinVersion: string;
  androidLatestVersion: string;
  androidForceUpdate: boolean;
  iosMinVersion: string;
  iosLatestVersion: string;
  iosForceUpdate: boolean;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  updatedAt: string;
  updatedBy: string;
}


