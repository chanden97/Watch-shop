import { useCallback, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const USERS_STORAGE_KEY = "watchly_users_v1";
const SESSION_STORAGE_KEY = "watchly_session_v1";

function safeReadStorage(storage, key, fallback) {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWriteStorage(storage, key, value) {
  try {
    if (value === null || value === undefined) {
      storage.removeItem(key);
    } else {
      storage.setItem(key, JSON.stringify(value));
    }
    return true;
  } catch {
    return false;
  }
}

function sanitizeUser(record) {
  if (!record) return null;
  const { password: _password, ...publicProfile } = record;
  return publicProfile;
}

function loadInitialSession() {
  const localSession = safeReadStorage(localStorage, SESSION_STORAGE_KEY, null);
  const sessionOnly = safeReadStorage(sessionStorage, SESSION_STORAGE_KEY, null);
  const activeEmail = localSession?.email || sessionOnly?.email;
  if (!activeEmail) return null;

  const users = safeReadStorage(localStorage, USERS_STORAGE_KEY, {});
  const record = users[activeEmail.toLowerCase()];
  if (record) {
    return sanitizeUser(record);
  }
  return localSession?.user || sessionOnly?.user || null;
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(loadInitialSession);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === USERS_STORAGE_KEY || event.key === SESSION_STORAGE_KEY) {
        setUser(loadInitialSession());
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const persistSession = useCallback((publicUser, rememberMe = true) => {
    const payload = { email: publicUser.email.toLowerCase(), user: publicUser };
    if (rememberMe) {
      safeWriteStorage(localStorage, SESSION_STORAGE_KEY, payload);
      safeWriteStorage(sessionStorage, SESSION_STORAGE_KEY, null);
    } else {
      safeWriteStorage(sessionStorage, SESSION_STORAGE_KEY, payload);
      safeWriteStorage(localStorage, SESSION_STORAGE_KEY, null);
    }
  }, []);

  const register = useCallback(
    ({ fullName, email, phone = "", password, profilePicture = "" }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const users = safeReadStorage(localStorage, USERS_STORAGE_KEY, {});

      if (users[normalizedEmail]) {
        return {
          success: false,
          error: "An account with this email already exists. Please sign in.",
        };
      }

      const newRecord = {
        id: `usr_${Date.now()}`,
        fullName: fullName.trim(),
        email: normalizedEmail,
        phone: phone.trim(),
        address: "",
        bio: "",
        profilePicture,
        password,
        memberTier: "Private Client",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      users[normalizedEmail] = newRecord;
      safeWriteStorage(localStorage, USERS_STORAGE_KEY, users);

      const publicUser = sanitizeUser(newRecord);
      setUser(publicUser);
      persistSession(publicUser, true);

      return { success: true, user: publicUser };
    },
    [persistSession]
  );

  const login = useCallback(
    ({ email, password, rememberMe = true }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const users = safeReadStorage(localStorage, USERS_STORAGE_KEY, {});
      const record = users[normalizedEmail];

      if (!record) {
        return {
          success: false,
          error: "No account found with this email. Please register first.",
        };
      }

      if (record.password && record.password !== password) {
        return {
          success: false,
          error: "Incorrect password for this account.",
        };
      }

      const publicUser = sanitizeUser(record);
      setUser(publicUser);
      persistSession(publicUser, rememberMe);

      return { success: true, user: publicUser };
    },
    [persistSession]
  );

  const updateProfile = useCallback((updates) => {
    setUser((current) => {
      if (!current) return current;
      const normalizedEmail = current.email.toLowerCase();
      const users = safeReadStorage(localStorage, USERS_STORAGE_KEY, {});
      const existing = users[normalizedEmail] || current;

      const updatedRecord = {
        ...existing,
        ...updates,
        email: normalizedEmail,
        updatedAt: new Date().toISOString(),
      };

      users[normalizedEmail] = updatedRecord;
      const savedUsers = safeWriteStorage(localStorage, USERS_STORAGE_KEY, users);
      if (!savedUsers) {
        return current;
      }

      const publicUser = sanitizeUser(updatedRecord);
      const hasLocalSession = Boolean(
        safeReadStorage(localStorage, SESSION_STORAGE_KEY, null)
      );
      safeWriteStorage(
        hasLocalSession ? localStorage : sessionStorage,
        SESSION_STORAGE_KEY,
        { email: normalizedEmail, user: publicUser }
      );
      return publicUser;
    });
  }, []);

  const updateProfilePicture = useCallback(
    (dataUrl) => {
      if (!user) return { success: false, error: "Please sign in first." };
      const normalizedEmail = user.email.toLowerCase();
      const users = safeReadStorage(localStorage, USERS_STORAGE_KEY, {});
      const existing = users[normalizedEmail] || user;

      const updatedRecord = {
        ...existing,
        profilePicture: dataUrl,
        updatedAt: new Date().toISOString(),
      };

      users[normalizedEmail] = updatedRecord;
      const saved = safeWriteStorage(localStorage, USERS_STORAGE_KEY, users);
      if (!saved) {
        return {
          success: false,
          error: "Image is too large to save locally. Please choose a smaller picture.",
        };
      }

      const publicUser = sanitizeUser(updatedRecord);
      const hasLocalSession = Boolean(
        safeReadStorage(localStorage, SESSION_STORAGE_KEY, null)
      );
      safeWriteStorage(
        hasLocalSession ? localStorage : sessionStorage,
        SESSION_STORAGE_KEY,
        { email: normalizedEmail, user: publicUser }
      );
      setUser(publicUser);
      return { success: true, user: publicUser };
    },
    [user]
  );

  const logout = useCallback(() => {
    setUser(null);
    safeWriteStorage(localStorage, SESSION_STORAGE_KEY, null);
    safeWriteStorage(sessionStorage, SESSION_STORAGE_KEY, null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        updateProfile,
        updateProfilePicture,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
