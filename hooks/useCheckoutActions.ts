"use client";

import { useCallback } from "react";
import { prepareWalletCheckout, startCheckout } from "@/lib/startCheckout";

/** Both payment methods carry the same item, return destination and attribution. */
export function useCheckoutActions({ location, returnPath, feature, itemId, originExamId }: Parameters<typeof startCheckout>[0]) {
  const handleUpgrade = useCallback(
    () => startCheckout({ location, returnPath, feature, itemId, originExamId }),
    [location, returnPath, feature, itemId, originExamId],
  );
  const prepareWallet = useCallback(
    () => prepareWalletCheckout({ location, returnPath, feature, itemId, originExamId }),
    [location, returnPath, feature, itemId, originExamId],
  );
  // Preserve the shared paywall prop while Stripe handles both wallet types.
  return { handleUpgrade, prepareApplePay: prepareWallet };
}
