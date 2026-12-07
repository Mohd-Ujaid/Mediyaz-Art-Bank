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
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    const existing: Partial<ActiveEggSession> = raw ? JSON.parse(raw) : {};
    const updated: ActiveEggSession = {
      registrationId: data.registrationId ?? existing.registrationId ?? "",
      isOtpVerified: data.isOtpVerified ?? existing.isOtpVerified ?? false,
      aadhaarInput: data.aadhaarInput ?? existing.aadhaarInput ?? "",
      phoneInput: data.phoneInput ?? existing.phoneInput ?? "",
      emailInput: data.emailInput ?? existing.emailInput ?? "",
      currentStep: data.currentStep ?? existing.currentStep ?? 1,
      savedAt: Date.now(),
    };
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updated));
  } catch {}
}

export function getActiveSession(): ActiveEggSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearActiveSession() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {}
}
