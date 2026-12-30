export const DEMO_ADMIN = { username: "admin", password: "Admin@$3252" } as const;

const KEY = "smartsecure:admin-session";

export function checkCredentials(username: string, password: string): boolean {
  return username.trim() === DEMO_ADMIN.username && password === DEMO_ADMIN.password;
}

export function isAdminLoggedIn(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function setAdminLoggedIn(value: boolean): void {
  try {
    if (value) window.localStorage.setItem(KEY, "1");
    else window.localStorage.removeItem(KEY);
  } catch {
    // storage unavailable: the demo session simply does not persist
  }
}
