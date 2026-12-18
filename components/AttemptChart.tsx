"use client";

// Score-over-attempts line chart shown in the dashboard's test drop-down.
// x = attempt (evenly spaced, labeled with the date where it changes),
// y = score %, dashed line at the 80% pass mark.

import { useEffect, useRef, useState } from "react";
import { practicePassResult } from "@/lib/examScoring";
import { TestSession } from "@/types";
import { useTranslation } from "@/contexts/LanguageContext";

export interface AttemptPoint {
  n: number;
  date: string;
  score: number;
  total: number;
  pct: number;
  passed: boolean | null;
}

function formatDate(value: Date | string | undefined, locale: string): string {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString(locale, { month: "short", day: "numeric" });
}

export function sessionsToAttemptPoints(
  sessions: TestSession[],
  locale: string = "en-US",
  passPct: number | null = 80
): AttemptPoint[] {
  return sessions.map((s, i) => {
    const total = s.totalQuestions || 50;
    const score = s.score ?? 0;
    const pct = Math.round((score / total) * 100);
    return {
      n: i + 1,
      date: formatDate(s.completedAt ?? s.startedAt, locale),
      score,
      total,
      pct,
      // The same line as the results page: a rounded percent passed 112/150
      // on a 75% test whose pass mark is 113.
      passed: practicePassResult(score, total, passPct),
    };
  });
}

export function AttemptChart({
  attempts,
  passPct = 80,
  passLabel,
}: {
  attempts: AttemptPoint[];
  // Where the dashed pass line sits (DMV 80, HTL 70) and its label.
  passPct?: number | null;
  passLabel?: string;
}) {
  const { t, language } = useTranslation();
  const japanese = language === "ja";
  const jaAttempt = (a: AttemptPoint) =>
    `第${a.n}回、${a.date}、${a.total}問中${a.score}問正解（${a.pct}%）${a.passed === null ? "" : a.passed ? "、合格" : "、不合格"}`;
  const [hover, setHover] = useState<number | null>(null);

  // Size the viewBox to the container so text renders at true pixel size on
  // every screen (a fixed 600px viewBox scaled down to a phone makes the
  // labels unreadably small).
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(600);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setWidth(Math.max(260, el.clientWidth));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const W = width;
  const H = 200;
  const PAD = { l: 38, r: 14, t: 16, b: 26 };
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const x = (i: number) =>
    attempts.length === 1 ? PAD.l + iw / 2 : PAD.l + (i / (attempts.length - 1)) * iw;
  const y = (pct: number) => PAD.t + (1 - pct / 100) * ih;

  // Label the first attempt of each distinct date; thin out if crowded
  const maxLabels = W < 420 ? 3 : 5;
  let labelIdx = attempts
    .map((a, i) => (i === 0 || a.date !== attempts[i - 1].date ? i : -1))
    .filter((i) => i >= 0);
  if (labelIdx.length > maxLabels) {
    const stride = Math.ceil(labelIdx.length / maxLabels);
    labelIdx = labelIdx.filter((_, k) => k % stride === 0 || k === labelIdx.length - 1);
  }

  const linePath = attempts.map((a, i) => `${i ? "L" : "M"}${x(i)},${y(a.pct)}`).join(" ");
  const last = attempts.length - 1;

  return (
    <div ref={containerRef}>
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="group"
      aria-label={japanese
        ? `練習テストの成績。${passPct === null ? "正解数を表示します。" : `合格ラインは${passPct}%です。`}${attempts.map(jaAttempt).join("。")}`
        : `Attempt history. ${passPct === null ? "Raw practice scores." : `Pass mark ${passPct}%.`} ${attempts.map((a) => `Attempt ${a.n}, ${a.date}: ${a.score} out of ${a.total}, ${a.pct}%${a.passed === null ? "" : a.passed ? ", passed" : ", not passed"}`).join(". ")}`}
      onMouseLeave={() => setHover(null)}
    >
      {/* Gridlines + y labels */}
      {[0, 50, 100].map((v) => (
        <g key={v}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="stroke-gray-100 dark:stroke-gray-800" strokeWidth="1" />
          <text x={PAD.l - 7} y={y(v) + 3} textAnchor="end" className="fill-gray-500 dark:fill-gray-400" fontSize="10">
            {v}%
          </text>
        </g>
      ))}
      {/* Only published numeric thresholds have a pass line. */}
      {passPct !== null && <>
      <line
        x1={PAD.l}
        x2={W - PAD.r}
        y1={y(passPct)}
        y2={y(passPct)}
        className="stroke-green-500"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.6"
      />
      <text x={W - PAD.r} y={y(passPct) - 5} textAnchor="end" className="fill-green-600" fontSize="10">
        {passLabel ?? t("dashboard.chartPassLine")}
      </text>
      </>}

      {/* Date labels */}
      {labelIdx.map((i) => (
        <text
          key={i}
          x={x(i)}
          y={H - 8}
          textAnchor={i === 0 ? "start" : i === last ? "end" : "middle"}
          className="fill-gray-500 dark:fill-gray-400"
          fontSize="10"
        >
          {attempts[i].date}
        </text>
      ))}

      {/* Score line + points */}
      <path d={linePath} fill="none" className="stroke-brand" strokeWidth="2" strokeLinejoin="round" />
      {attempts.map((a, i) => (
        <g key={i}>
          <circle
            cx={x(i)}
            cy={y(a.pct)}
            r={hover === i ? 5.5 : 4}
            className={`${a.passed ? "fill-green-500" : "fill-brand"} stroke-white`}
            strokeWidth="2"
          />
          {/* invisible hit target */}
          <rect
            x={x(i) - (attempts.length > 1 ? iw / (attempts.length - 1) / 2 : iw / 2)}
            y={PAD.t}
            width={attempts.length > 1 ? iw / (attempts.length - 1) : iw}
            height={ih}
            fill="transparent"
            tabIndex={0}
            role="img"
            aria-label={japanese ? jaAttempt(a) : `Attempt ${a.n}, ${a.date}: ${a.score} of ${a.total}, ${a.pct}%`}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            onMouseEnter={() => setHover(i)}
          />
        </g>
      ))}

      {/* Direct label on the latest attempt (hidden while hovering another) */}
      {(hover === null || hover === last) && (
        <text
          x={x(last)}
          y={Math.max(y(attempts[last].pct) - 10, 12)}
          textAnchor={last === 0 ? "middle" : "end"}
          className="fill-gray-700 dark:fill-gray-300"
          fontSize="11"
          fontWeight="bold"
        >
          {attempts[last].pct}%
        </text>
      )}

      {/* Hover tooltip */}
      {hover !== null && hover !== last && (
        <text
          x={Math.min(Math.max(x(hover), PAD.l + 40), W - PAD.r - 40)}
          y={Math.max(y(attempts[hover].pct) - 10, 12)}
          textAnchor="middle"
          className="fill-gray-700 dark:fill-gray-300"
          fontSize="11"
          fontWeight="bold"
        >
          {attempts[hover].score}/{attempts[hover].total} · {attempts[hover].pct}% ·{" "}
          {attempts[hover].date}
        </text>
      )}
    </svg>
    </div>
  );
}
