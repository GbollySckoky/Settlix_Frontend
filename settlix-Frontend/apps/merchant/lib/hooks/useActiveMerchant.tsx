"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

const storageKey = "merchant.activeId";

type ActiveMerchantContextValue = {
  merchantId: string;
  selectMerchant: (merchantId: string) => void;
};

const ActiveMerchantContext = createContext<ActiveMerchantContextValue | null>(null);

function merchantIdFromPath(pathname: string) {
  const match = pathname.match(/^\/merchants\/([^/]+)\/?$/);
  if (!match) return "";
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export function ActiveMerchantProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [merchantId, setMerchantId] = useState("");

  useEffect(() => {
    const routeMerchantId = merchantIdFromPath(pathname);
    if (routeMerchantId) {
      setMerchantId(routeMerchantId);
      window.localStorage.setItem(storageKey, routeMerchantId);
      return;
    }
    setMerchantId(window.localStorage.getItem(storageKey) ?? "");
  }, [pathname]);

  const value = useMemo(
    () => ({
      merchantId,
      selectMerchant: (id: string) => {
        setMerchantId(id);
        window.localStorage.setItem(storageKey, id);
      },
    }),
    [merchantId],
  );

  return (
    <ActiveMerchantContext.Provider value={value}>
      {children}
    </ActiveMerchantContext.Provider>
  );
}

export function useActiveMerchant() {
  const context = useContext(ActiveMerchantContext);
  if (!context) {
    throw new Error("useActiveMerchant must be used inside ActiveMerchantProvider");
  }
  return context;
}
