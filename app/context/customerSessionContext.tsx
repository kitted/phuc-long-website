"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CustomerSession = {
  customer: {
    id: string;
    code: string;
    name: string;
    phone: string;
    address: string;
    points: number;
    invoicePoints: number;
    productPoints: number;
    tier: string;
  };
  credentials: { customerCode: string; phone: string };
  verifiedAt: string;
};

type CustomerSessionContextValue = {
  session: CustomerSession | null;
  ready: boolean;
  verify: (customerCode: string, phone: string) => Promise<CustomerSession>;
  logout: () => void;
};

const storageKey = "phuc-long-customer-session-v1";
const CustomerSessionContext = createContext<CustomerSessionContextValue | null>(null);

export function CustomerSessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<CustomerSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const restore = async () => {
      try {
        const stored = sessionStorage.getItem(storageKey);
        if (!stored) return;
        const saved = JSON.parse(stored) as CustomerSession;
        const response = await fetch("/api/customers/lookup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(saved.credentials),
        });
        const result = await response.json();
        if (!response.ok) throw new Error("Phiên khách hàng không còn hợp lệ.");
        const restored = { ...saved, customer: result.data, verifiedAt: new Date().toISOString() };
        sessionStorage.setItem(storageKey, JSON.stringify(restored));
        setSession(restored);
      } catch {
        sessionStorage.removeItem(storageKey);
        setSession(null);
      } finally {
        setReady(true);
      }
    };
    restore();
  }, []);

  const verify = useCallback(async (customerCode: string, phone: string) => {
    const response = await fetch("/api/customers/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customerCode: customerCode.trim(), phone: phone.trim() }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Không thể xác minh khách hàng.");
    const nextSession: CustomerSession = {
      customer: result.data,
      credentials: { customerCode: customerCode.trim(), phone: phone.trim() },
      verifiedAt: new Date().toISOString(),
    };
    sessionStorage.setItem(storageKey, JSON.stringify(nextSession));
    setSession(nextSession);
    return nextSession;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(storageKey);
    setSession(null);
  }, []);

  const value = useMemo(() => ({ session, ready, verify, logout }), [session, ready, verify, logout]);
  return <CustomerSessionContext.Provider value={value}>{children}</CustomerSessionContext.Provider>;
}

export function useCustomerSession() {
  const context = useContext(CustomerSessionContext);
  if (!context) throw new Error("useCustomerSession must be used inside CustomerSessionProvider");
  return context;
}
