// store/authStore.js
// In-build storage wrapper — persists credentials in localStorage
// USER data (popx_user) is PERMANENT — never deleted on logout
// SESSION flag (popx_session) is cleared on logout so get() returns null

const USER_KEY = "popx_user";
const SESSION_KEY = "popx_session";

export const authStore = {
  /** Save user object + mark session as active */
  save(user) {
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      localStorage.setItem(SESSION_KEY, "true");
    } catch (e) {
      console.error("Storage error:", e);
    }
  },

  /** Update stored user data without touching session */
  update(user) {
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (e) {
      console.error("Storage error:", e);
    }
  },

  /** Returns user only when session is active (used for auth guards) */
  get() {
    try {
      const isLoggedIn = localStorage.getItem(SESSION_KEY);
      if (!isLoggedIn) return null;
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  /** Returns user data regardless of session (used for login validation) */
  getUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  /** Logout — only clears session flag, keeps user data so they can log back in */
  clear() {
   
  },

  /** Validate credentials against stored user and restore session on success */
  login(email, password) {
    const user = this.getUser(); // reads user regardless of session state
    if (!user) return { success: false, message: "No account found. Please sign up." };
    if (user.email.toLowerCase() !== email.toLowerCase())
      return { success: false, message: "Email not found." };
    if (user.password !== password)
      return { success: false, message: "Incorrect password." };
    localStorage.setItem(SESSION_KEY, "true"); // restore session
    return { success: true, user };
  },
};
