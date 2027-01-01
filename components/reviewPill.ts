// The green "reviewed for 2027" pill on exam landings (components/exam/PracticeReview.tsx)
// and on the homepages (components/home/SearchHome.tsx), and the page both open.
// Kept in components/, not lib/: Tailwind does not scan lib/, so its classes there get no CSS.
export const REVIEWS_PATH = "/reviewed-for-2027";
export const REVIEW_PILL =
  "inline-block whitespace-nowrap rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 dark:hover:bg-emerald-900";
