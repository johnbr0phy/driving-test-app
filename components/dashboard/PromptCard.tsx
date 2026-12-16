import type { ReactNode } from "react";

interface PromptCardProps {
  title: ReactNode;
  details?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  dataTheme?: string;
  className?: string;
}

export const promptPrimary = "bg-brand text-white hover:bg-brand-hover";

export function PromptCard({ title, details, children, footer, dataTheme, className = "" }: PromptCardProps) {
  return (
    <div
      data-theme={dataTheme}
      className={`rounded-xl border border-brand-border-light bg-gradient-to-r from-brand-light to-brand-gradient-to p-3 sm:p-4 ${className}`}
    >
      <p className="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-50 leading-snug">{title}</p>
      {details}
      <div className="mt-3 grid grid-flow-col auto-cols-fr gap-2">{children}</div>
      {footer}
    </div>
  );
}
