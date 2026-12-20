"use client";

import { createContext, Suspense } from "react";
import { usePathname } from "next/navigation";
import { usePurchaseReturn } from "@/hooks/usePurchaseReturn";

// Stripe verification changes the account's access. Keep its confirmation
// in the layout so it survives the dashboard unmount during the new bank load.
export const DashboardPurchase = createContext<ReturnType<typeof usePurchaseReturn>>({
  justPurchased: false,
  dismiss: () => {},
});

function DashboardReturn({ children }: { children: React.ReactNode }) {
  const purchase = usePurchaseReturn();
  return <DashboardPurchase.Provider value={purchase}>{children}</DashboardPurchase.Provider>;
}

export function DashboardPurchaseProvider({ children }: { children: React.ReactNode }) {
  if (!usePathname().endsWith("/dashboard")) return children;
  return <Suspense fallback={null}><DashboardReturn>{children}</DashboardReturn></Suspense>;
}
