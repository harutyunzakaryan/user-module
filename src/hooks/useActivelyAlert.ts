import { useEffect, useMemo, useRef, useState } from 'react';

type ActivelyAlertMeta = {
  count: number;
  lastShownAt: number;
  finalShownAt?: number;
};

const ONE_MONTH_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const ONE_DAY_MS = 24 * 60 * 60 * 1000; // 1 day
const COOKIE_BASE = 'actively_alert_meta';

const readCookie = (name: string): string | null => {
  if (typeof document === 'undefined') return null;
  const nameEQ = name + '=';
  const parts = document.cookie.split(';');
  for (let i = 0; i < parts.length; i++) {
    let c = parts[i];
    while (c.startsWith(' ')) c = c.substring(1);
    if (c.startsWith(nameEQ)) return c.substring(nameEQ.length);
  }
  return null;
};

const setCookie = (name: string, value: string, days: number): void => {
  if (typeof document === 'undefined') return;
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/`;
};

const readMeta = (cookieName: string): ActivelyAlertMeta => {
  try {
    const raw = readCookie(cookieName);
    if (!raw) return { count: 0, lastShownAt: 0 };
    const parsed = JSON.parse(decodeURIComponent(raw)) as ActivelyAlertMeta;
    return {
      count: parsed.count || 0,
      lastShownAt: parsed.lastShownAt || 0,
      finalShownAt: parsed.finalShownAt,
    };
  } catch {
    return { count: 0, lastShownAt: 0 };
  }
};

const writeMeta = (cookieName: string, meta: ActivelyAlertMeta): void => {
  setCookie(cookieName, encodeURIComponent(JSON.stringify(meta)), 400);
};

const shouldShow = (meta: ActivelyAlertMeta, now: number): boolean => {
  if (meta.count < 3) {
    if (meta.lastShownAt === 0) return true;
    return now - meta.lastShownAt >= ONE_DAY_MS; // once per day for first 3
  }
  if (!meta.finalShownAt && meta.lastShownAt > 0 && now - meta.lastShownAt >= ONE_MONTH_MS) {
    return true; // one more time after 1 month
  }
  return false;
};

const recordOpen = (meta: ActivelyAlertMeta, now: number): ActivelyAlertMeta => {
  if (meta.count < 3) {
    return { ...meta, count: meta.count + 1, lastShownAt: now };
  }
  if (!meta.finalShownAt) {
    return { ...meta, finalShownAt: now };
  }
  return meta;
};

export function useActivelyAlertModal(params: {
  userId?: string | number;
  isActiveSearch: boolean;
}) {
  const { userId, isActiveSearch } = params;
  const cookieKey = useMemo(
    () => (userId ? `${COOKIE_BASE}_${userId}` : COOKIE_BASE),
    [userId],
  );
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isActiveSearch) {
      setIsOpen(false);
      return;
    }
    const now = Date.now();
    const meta = readMeta(cookieKey);
    if (shouldShow(meta, now)) {
      setIsOpen(true);
      const updated = recordOpen(meta, now);
      writeMeta(cookieKey, updated);
    } else {
      setIsOpen(false);
    }
  }, [cookieKey, isActiveSearch]);

  const close = () => {
    setIsOpen(false);
  };

  return { isOpen, close };
}

export default useActivelyAlertModal;


