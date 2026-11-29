"use client";

import { useCallback } from "react";
import { prepareApplePayCheckout, startCheckout } from "@/lib/startCheckout";

/** Both payment methods carry the same item, return destination and attribution. */
export function useCheckoutActions({ location, returnPath, feature, itemId, originExamId }: Parameters<typeof startCheckout>[0]) {
  const handleUpgrade = useCallback(
    () => startCheckout({ location, returnPath, feature, itemId, originExamId }),
    [location, returnPath, feature, itemId, originExamId],
  );
  const prepareApplePay = useCallback(
    () => prepareApplePayCheckout({ location, returnPath, feature, itemId, originExamId }),
    [location, returnPath, feature, itemId, originExamId],
  );
  return { handleUpgrade, prepareApplePay };
}
