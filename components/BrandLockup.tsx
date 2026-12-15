"use client";

import Link from "next/link";
import Image from "next/image";
import { useIsPremium } from "@/hooks/useIsPremium";

/**
 * The header logo goes to the homepage. It never uses a test's own tiger.
 * Landing pages always use the smiling logo, including for Premium members.
 */
export function BrandLockup({ landing = false }: { landing?: boolean }) {
  const { isPremium } = useIsPremium();
  return (
    <Link href="/" aria-label="Tigertest home" className="flex flex-shrink-0 items-center hover:opacity-80 transition-opacity">
      <Image src={isPremium && !landing ? "/tiger-premium-header.webp" : "/tiger-header.webp"} alt="" width={40} height={40} className="h-10 w-10" priority />
    </Link>
  );
}
