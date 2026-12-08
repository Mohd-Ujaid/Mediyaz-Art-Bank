const SESSION_STORAGE_KEY = "mediyaz_egg_active_session";

export interface ActiveEggSession {
  registrationId: string;
  isOtpVerified: boolean;
  aadhaarInput: string;
  phoneInput: string;
  emailInput: string;
  currentStep: number;
  savedAt: number;
}

export function saveActiveSession(data: Partial<ActiveEggSession>) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    const existing: Partial<ActiveEggSession> = raw ? JSON.parse(raw) : {};
    // Security: never persist Aadhaar number in browser storage
    const updated: ActiveEggSession = {
      registrationId: data.registrationId ?? existing.registrationId ?? "",
      isOtpVerified: data.isOtpVerified ?? existing.isOtpVerified ?? false,
      aadhaarInput: "",
      phoneInput: data.phoneInput ?? existing.phoneInput ?? "",
      emailInput: data.emailInput ?? existing.emailInput ?? "",
      currentStep: data.currentStep ?? existing.currentStep ?? 1,
      savedAt: Date.now(),
    };
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updated));
    // Clean up any legacy localStorage copy
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {}
  } catch {}
}

export function getActiveSession(): ActiveEggSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ActiveEggSession;
    return { ...parsed, aadhaarInput: "" };
  } catch {
    return null;
  }
}

export function clearActiveSession() {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {}
}
