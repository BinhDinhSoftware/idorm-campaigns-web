import firebase_app from "../config";
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  getDocs, 
  query, 
  updateDoc,
  getDoc
} from "firebase/firestore";
import { FirestoreBanner, FirestorePromotionalAd, FirestoreFeedback, DormSettings } from "@/types/firestore";

const db = getFirestore(firebase_app);

// ==========================================
// BANNER SERVICES
// ==========================================

export async function getBanners(): Promise<FirestoreBanner[]> {
  try {
    const q = query(collection(db, "idorm_banners"));
    const querySnapshot = await getDocs(q);
    const banners = querySnapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() } as FirestoreBanner))
      .filter(banner => !banner.deletedAt)
      .sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
    return banners;
  } catch (error) {
    console.error("Error fetching banners:", error);
    return [];
  }
}

export async function saveBanner(banner: Partial<FirestoreBanner> & { id?: string }): Promise<void> {
  const bannerCollection = collection(db, "idorm_banners");
  const now = new Date().toISOString();
  
  const docRef = banner.id ? doc(db, "idorm_banners", banner.id) : doc(bannerCollection);
  const data: Partial<FirestoreBanner> = {
    title: banner.title ?? "",
    description: banner.description ?? "",
    badgeText: banner.badgeText ?? "",
    imageUrl: banner.imageUrl ?? "",
    sort: Number(banner.sort ?? 0),
    status: banner.status ?? "active",
    clicks: Number(banner.clicks ?? 0),
    views: Number(banner.views ?? 0),
    endDate: banner.endDate ?? null,
    updatedAt: now,
    deletedAt: null
  };

  if (!banner.id) {
    data.createdAt = now;
  }

  await setDoc(docRef, data, { merge: true });
}

export async function deleteBanner(id: string): Promise<void> {
  const docRef = doc(db, "idorm_banners", id);
  const now = new Date().toISOString();
  await updateDoc(docRef, {
    deletedAt: now,
    status: "inactive",
    updatedAt: now
  });
}

// ==========================================
// PROMOTIONAL ADS & CAMPAIGNS SERVICES
// ==========================================

export async function getPromotionalAds(): Promise<FirestorePromotionalAd[]> {
  try {
    const q = query(collection(db, "idorm_promotional_ads"));
    const querySnapshot = await getDocs(q);
    const ads = querySnapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() } as FirestorePromotionalAd))
      .filter(ad => !ad.deletedAt)
      .sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
    return ads;
  } catch (error) {
    console.error("Error fetching promotional ads:", error);
    return [];
  }
}

export async function savePromotionalAd(ad: Partial<FirestorePromotionalAd> & { id?: string }): Promise<void> {
  const adCollection = collection(db, "idorm_promotional_ads");
  const now = new Date().toISOString();
  
  const isUpdate = !!ad.id;
  const docRef = isUpdate ? doc(db, "idorm_promotional_ads", ad.id!) : doc(adCollection);

  // Build the data payload (without `id` — Firestore rejects it in doc data)
  const data: Record<string, any> = {
    displayScreen: ad.displayScreen ?? "home",
    position: ad.position ?? "middle",
    title: ad.title || null,
    description: ad.description || null,
    bannerUrl: ad.bannerUrl ?? "",
    urlRedirect: ad.urlRedirect || null,
    actionText: ad.actionText ?? "Xem ngay",
    actionTextPosition: ad.actionTextPosition ?? "START",
    actionStyle: ad.actionStyle ?? "DEFAULT",
    sort: Number(ad.sort ?? 0),
    gradientStart: ad.gradientStart || null,
    gradientEnd: ad.gradientEnd || null,
    overlay: Number(ad.overlay ?? 40),
    status: ad.status ?? "active",
    clicks: Number(ad.clicks ?? 0),
    views: Number(ad.views ?? 0),
    startDate: ad.startDate ?? null,
    endDate: ad.endDate ?? null,
    updatedAt: now,
    deletedAt: null,
  };

  if (!isUpdate) {
    data.createdAt = now;
  }

  console.log("[savePromotionalAd]", isUpdate ? "UPDATE" : "CREATE", docRef.id, data);
  await setDoc(docRef, data, { merge: true });
}

export async function deletePromotionalAd(id: string): Promise<void> {
  const docRef = doc(db, "idorm_promotional_ads", id);
  const now = new Date().toISOString();
  await updateDoc(docRef, {
    deletedAt: now,
    status: "inactive",
    updatedAt: now
  });
}

// ==========================================
// FEEDBACK SERVICES
// ==========================================

export async function getFeedbacks(): Promise<FirestoreFeedback[]> {
  try {
    const q = query(collection(db, "idorm_feedbacks"));
    const querySnapshot = await getDocs(q);
    const feedbacks = querySnapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() } as FirestoreFeedback))
      .filter(feedback => !feedback.deletedAt)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return feedbacks;
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
    return [];
  }
}

export async function updateFeedbackStatus(
  id: string,
  status: "PENDING" | "PROCESSING" | "RESOLVED" | "REJECTED",
  userEmail: string
): Promise<void> {
  const docRef = doc(db, "idorm_feedbacks", id);
  const now = new Date().toISOString();
  await updateDoc(docRef, {
    status,
    updatedAt: now,
    updatedBy: userEmail,
  });
}

export async function deleteFeedback(id: string): Promise<void> {
  const docRef = doc(db, "idorm_feedbacks", id);
  const now = new Date().toISOString();
  await updateDoc(docRef, {
    deletedAt: now,
    updatedAt: now,
  });
}

// ==========================================
// SETTINGS SERVICES
// ==========================================

export async function getDormSettings(): Promise<DormSettings | null> {
  try {
    const docRef = doc(db, "idorm_settings", "app_config");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as DormSettings;
    }
    return null;
  } catch (error) {
    console.error("Error fetching dorm settings:", error);
    return null;
  }
}

export async function saveDormSettings(settings: Partial<DormSettings>, userEmail: string): Promise<void> {
  const docRef = doc(db, "idorm_settings", "app_config");
  const now = new Date().toISOString();
  const data = {
    ...settings,
    updatedAt: now,
    updatedBy: userEmail,
  };
  await setDoc(docRef, data, { merge: true });
}


