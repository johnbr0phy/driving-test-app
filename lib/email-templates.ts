// All Tigertest transactional and lifecycle emails.
//
// The shared shell follows the approved email journey: the event exam's real
// tiger and light theme, a 560px white card, and a neutral unknown-exam fallback.
// Tables and inline styles keep the layout usable in email clients.

import { createT, type Language } from "@/i18n";
import { emailGreeting, emailLanguage } from "@/lib/emailLanguage";
import { MILLIONTH_COPY } from "@/lib/millionthEmailCopy";
import { announcementInbox } from "@/lib/announcementEmailCopy";
import { quizCreate } from "@/i18n/quizCreate";
import { navigationCopy } from "@/i18n/navigation";
import { testRequest, testRequestLabels } from "@/i18n/testRequest";
import { emailShellCopy } from "@/lib/emailShellCopy";
import { welcomeInbox, WELCOME_COPY } from "@/lib/welcomeEmailCopy";
import { EMAIL_INBOX, exitQuestionInbox, topPrepperInbox, emailPreheader } from "@/lib/email-inbox";
import { SITE_URL as SITE } from "@/lib/siteUrl";
import { practiceLabel } from "@/lib/practiceLabel";
import { postalFooterLine } from "@/lib/emailPostal";
import { EmailVoice, dashboardUrl, statsUrl, emailExamName } from "@/lib/email-voice";
import { TEST_REQUEST_PICKS } from "@/lib/test-requests";
import { emailBrand } from "@/lib/email-brand";
import type { TigerExpression } from "@/lib/tigerAssets";
import { EXAMS_V2 } from "@/lib/v2/registry";
import { reportReplyCopy } from "@/lib/reportReplyCopy";
import { CHECKOUT_COPY, purchaseInbox, recoveryInbox } from "@/lib/checkoutEmailCopy";
import { tigerTimeEmailCopy } from "@/lib/tigerTimeEmailCopy";
import { studyEmailCopy } from "@/lib/studyEmailCopy";
import { emailPremiumBenefits, REMINDER_CAMPAIGNS, reminderCopy, reminderInbox, type ReminderKey } from "@/lib/reminderEmailCopy";
import { giftOccasion, giftTigerEmailPath } from "@/lib/giftOccasions";
import { GIFT_PITCH, GIFT_UNLOCKS } from "@/lib/gift";
import { giftEmailCopy, giftGreeting } from "@/lib/giftEmailCopy";

interface ShellOptions {
  /** <title>, used by some clients as the preview label. */
  title: string;
  /** Text shown beside the subject in supporting inboxes. */
  preheader: string;
  voice?: EmailVoice;
  expression?: TigerExpression;
  eyebrow?: string;
  /** The main heading inside the card. */
  heading: string;
  /** Inner HTML for the body cell: paragraphs, lists and the CTA. */
  body: string;
  /**
   * Transactional emails (purchase receipt) omit the unsubscribe link, since
   * they are not marketing and there is nothing to opt out of.
   */
  unsubscribe?: boolean;
  /** <html lang> and the footer's two lines, for an email not in English. */
  lang?: string;
  footerNote?: string;
  privacyLabel?: string;
  /** Full-width image across the top of the card, in place of the tiger and label. */
  banner?: { src: string; alt: string; width: number; height: number };
  /** A one-off tiger (absolute URL) in place of the exam tiger, shown at 120px. */
  tiger?: { src: string; alt: string };
}

/** Body paragraph in house style. */
export function p(html: string): string {
  return `              <p style="margin: 0 0 17px; color: #3d5155; font-size: 16px; line-height: 1.65;">
                ${html}
              </p>`;
}

/** Bulleted list in house style. */
export function ul(items: string[]): string {
  return `              <ul style="margin: 0 0 20px; padding-left: 24px; color: #333333; font-size: 16px; line-height: 1.8;">
${items.map((i) => `                <li>${i}</li>`).join("\n")}
              </ul>`;
}

/** The shell replaces the neutral button colour with the exam accent. */
export function cta(href: string, label: string): string {
  return `              <table role="presentation" style="margin: 27px 0 19px; border-collapse: collapse;">
                <tr>
                  <td align="center">
                    <a href="${href}" style="display: inline-block; padding: 15px 23px; background-color: #1a1a1a; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 16px;">${label}</a>
                  </td>
                </tr>
              </table>`;
}

/** Sign-off. Every email is from John, not from a faceless team. */
export function signoff(lead = "Good luck,"): string {
  return `              <p style="margin: 24px 0 0; color: #4a4a4a; font-size: 15px; line-height: 1.7;">
                ${lead}<br>
                John @ Tigertest.io
              </p>`;
}

export function emailShell({
  title, preheader, heading, body, voice, expression = 3,
  eyebrow, unsubscribe = true, lang: requestedLang, footerNote, privacyLabel, banner, tiger,
}: ShellOptions): string {
  const brand = emailBrand(voice?.id, expression);
  const lang = emailLanguage(requestedLang);
  const copy = emailShellCopy[lang];
  const service = reportReplyCopy(lang).copy;
  const practice = lang === "en" ? " PRACTICE" : "";
  const label = tiger ? "Tigertest.io" : brand.known && voice ? `TIGERTEST · ${esc(emailExamName(voice, lang).toLocaleUpperCase(lang))}${practice}` : "TIGERTEST";
  const alt = lang !== "en" ? "" : brand.known && voice ? esc(voice.shortName) + " practice tiger" : "Tigertest tiger";
  const languageParam = `&amp;lang=${lang}`;
  const privacy = `<a href="${SITE}/privacy" style="color: #64777b;">${esc(privacyLabel ?? service.privacy)}</a>`;
  const footerLinks = unsubscribe
    ? `<a href="${SITE}/unsubscribe?token={{unsubscribeToken}}${languageParam}" style="color: #64777b;">${esc(copy.unsubscribe)}</a> · ${privacy}`
    : privacy;
  const themedBody = body
    .replaceAll("background-color: #1a1a1a", `background-color: ${brand.accent}`)
    .replaceAll("#FF6B35", brand.accent);
  return `<!DOCTYPE html>
<html lang="${esc(lang)}"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<style>@media only screen and (max-width: 480px) { .email-body { padding: 22px 20px 26px !important; } .email-heading { font-size: 27px !important; } }</style>
</head>
<body style="margin: 0; padding: 0; background-color: ${brand.light}; font-family: Arial, Helvetica, sans-serif;">
${emailPreheader(preheader)}
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: ${brand.light};"><tr><td align="center" style="padding: 30px 12px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width: 100%; max-width: 560px; background-color: #ffffff; border: 1px solid ${brand.border}; border-radius: 18px; overflow: hidden;">
${banner
  ? `<tr><td style="padding: 24px 24px 0; line-height: 0;">
<img src="${banner.src}" width="${banner.width}" height="${banner.height}" alt="${esc(banner.alt)}" style="width: 100%; max-width: ${banner.width}px; height: auto; display: block; border: 0;">
</td></tr>`
  : `<tr><td align="center" style="padding: 28px 28px 12px;">
${tiger
  ? `<img src="${tiger.src}" width="120" height="120" alt="${esc(tiger.alt)}" style="width: 120px; height: 120px; display: block; border: 0;">`
  : `<img src="${brand.tiger}" width="100" height="100" alt="${alt}" style="width: 100px; height: 100px; display: block; border: 0;">`}
<p style="font-size: 12px; letter-spacing: 2px; font-weight: 700; color: ${brand.accent}; margin: 13px 0 0;">${label}</p>
</td></tr>`}
<tr><td class="email-body" style="padding: 25px 32px 30px;">
<p style="font-size: 10px; letter-spacing: 1.7px; font-weight: 700; color: ${brand.accent}; margin: 0 0 11px;">${esc(eyebrow ?? copy.next)}</p>
<h1 class="email-heading" style="font-size: 29px; line-height: 1.2; letter-spacing: -0.7px; color: ${brand.ink}; margin: 0 0 23px;">${esc(heading)}</h1>
${themedBody}
</td></tr></table>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 540px;"><tr><td style="text-align: center; padding: 22px 14px 10px; font-size: 11px; line-height: 1.75; color: #64777b;">
${esc(unsubscribe ? copy.reason : footerNote ?? service.footer)}<br>
${footerLinks}${postalFooterLine(lang)}
</td></tr></table>
</td></tr></table></body></html>`;
}

const utm = (campaign: string) =>
  `utm_source=tigertest&utm_medium=email&utm_campaign=${campaign}`;

/**
 * The "what should we build next?" answer grid: two pill links per row, each
 * one click to /api/feedback/test-request, which records the pick and asks
 * for the exact exam. {{unsubscribeToken}} doubles as the user token.
 */
export function testRequestButtons(campaign: string, lang: Language = "en"): string {
  const labels = testRequestLabels(lang);
  const cell = (id: string) =>
    `                  <td style="width: 50%; padding: 4px;">
                    <a href="${SITE}/api/feedback/test-request?pick=${id}&t={{unsubscribeToken}}&src=email&lang=${lang}&${utm(campaign)}" style="display: block; padding: 12px 10px; border: 1px solid #e5e5e5; border-radius: 10px; color: #1a1a1a; text-decoration: none; font-size: 14px; font-weight: 500; text-align: center;">${esc(labels[id])}</a>
                  </td>`;
  const rows: string[] = [];
  for (let i = 0; i < TEST_REQUEST_PICKS.length; i += 2) {
    const [a, b] = [TEST_REQUEST_PICKS[i], TEST_REQUEST_PICKS[i + 1]];
    rows.push(
      `                <tr>\n${cell(a.id)}\n${b ? cell(b.id) : '                  <td style="width: 50%; padding: 4px;"></td>'}\n                </tr>`,
    );
  }
  return `              <table role="presentation" style="width: 100%; border-collapse: collapse; margin: 0 0 24px;">
${rows.join("\n")}
              </table>`;
}

/** Tracked dashboard link for this voice. */
const DASH = (v: EmailVoice, campaign: string) => dashboardUrl(v, campaign);
const STATS = (v: EmailVoice, campaign: string) => statsUrl(v, campaign);

/**
 * The purchase receipt. A guest buyer (paid without signing in) is told which
 * account Premium went to and how to sign in to it on another device.
 */
export function purchaseWelcomeHtml(
  v: EmailVoice,
  opts?: { lang?: Language; guest?: { email: string; createdForGuest: boolean; signInLink?: string } },
): string {
  const campaign = "purchase_welcome";
  const isV2 = EXAMS_V2.some((e) => e.id === v.id);
  const knownPaidStats = v.id !== "unknown" && !isV2;
  const lang = emailLanguage(opts?.lang);
  const copy = lang === "en" ? null : CHECKOUT_COPY[lang];
  const inbox = purchaseInbox(v, lang);
  const exam = esc(emailExamName(v, lang));
  const guest = opts?.guest;
  const instructions: string[] = [];
  if (guest) {
    const address = `<strong style="font-weight: 600;">${esc(guest.email)}</strong>`;
    if (guest.createdForGuest) {
      instructions.push(p([
        copy?.created(address) ?? `We made your Tigertest account with ${address}, the email you paid with.`,
        ...(guest.signInLink ? [copy?.oneTap ?? "To use it on any device, open this email there and tap the button below: it signs you in, no password needed, for the next 7 days."] : []),
        copy?.password(esc(createT(lang)("common.forgotPassword"))) ?? `${guest.signInLink ? "After that" : "To sign in on another device"}, open the sign-in page and tap Forgot password to set a password (or use Sign in with Google if it is a Google address).`,
      ].join(" ")));
    } else {
      instructions.push(p(copy?.existing(address) ?? `Premium is on the Tigertest account you already had with ${address}. Sign in with that address to use it.`));
    }
  }
  const button = knownPaidStats ? copy?.openStats(exam) ?? `Open My ${exam} Stats`
    : isV2 && v.hasPremium ? copy?.openPractice(exam) ?? `Open ${exam} Practice`
    : copy?.openSite ?? "Open Tigertest";
  return emailShell({
    lang,
    eyebrow: copy?.receiptLabel ?? "PURCHASE CONFIRMATION",
    expression: 1,
    voice: v,
    title: inbox.subject,
    preheader: inbox.preheader,
    heading: copy?.ready ?? "Your Premium access is ready.",
    unsubscribe: false,
    body: [
      p(copy?.active ?? "Your purchase is confirmed. Premium is active on your Tigertest account, on every device you sign in on."),
      ...instructions,
      // Use the purchased exam's own benefits wherever it has paid steps.
      ...(!v.hasPremium || v.id === "dmv"
        ? [p(copy?.benefits ?? "Premium includes the DMV's extra training sets and practice tests, and full stats on exams where those require paid access.")]
        : []),
      ...(knownPaidStats ? [p(copy?.stats(exam) ?? `Start with your full ${exam} stats.`)] : []),
      ...(v.id !== "dmv" && v.hasPremium
        ? [p(copy?.practice(exam) ?? `You can now use these ${exam} practice activities.`), ul(emailPremiumBenefits(v, lang))]
        : []),
      ...(isV2 && !v.hasPremium ? [p(copy?.free(exam) ?? `Your ${exam} tests, drills, study plan and mistake notebook were already free. This purchase adds the account-wide Premium features above.`)] : []),
      // A guest may open this on a device they never signed in on.
      guest
        ? cta(esc(guest.signInLink || `${SITE}/login`), copy?.signIn ?? "Sign In to Tigertest")
        : cta(knownPaidStats ? STATS(v, campaign) : DASH(v, campaign), button),
      p(copy?.reply ?? "Reply if anything looks wrong and a human will read it."),
      signoff(copy?.thanks ?? "Thanks,"),
    ].join("\n"),
  });
}

export type EmailTemplate = (voice: EmailVoice, lang?: Language) => string;

/** The six study reminders share the same card, exam context and tracked links. */
function localizedReminder(key: ReminderKey, v: EmailVoice, locale?: Language): string | null {
  const local = reminderCopy(locale);
  if (!local) return null;
  const { lang, copy, t } = local;
  const campaign = REMINDER_CAMPAIGNS[key];
  const { subject, preheader } = reminderInbox(key, v, lang);
  const [heading, , intro, detail] = copy[key];
  const achievement = key === "superAmazingUnlocked";
  const share = key === "inactiveShareRequest";
  const body = [p(esc(intro))];
  if (key === "paywallAbandon") {
    body.push(p("<strong>{{paywallName}}</strong>"), p(esc(t("paywall.whatYouGet"))), ul(emailPremiumBenefits(v, lang)));
  } else {
    body.push(p(esc(key === "firstTestReminder" && v.id === "sat" ? copy.sat : detail)));
  }
  if (share) {
    body.push(cta(`${SITE}/?${utm(campaign)}`, esc(copy.visit)));
  } else {
    body.push(cta(DASH(v, campaign), esc(achievement ? copy.fireworks : t("common.goToDashboard"))));
  }
  if (key === "paywallAbandon") body.push(p(esc(detail)));
  if (key === "secondTestNudge") {
    const v2 = EXAMS_V2.some(e => e.id === v.id);
    const label = v2 ? copy.plan : t("dashboard.viewStats");
    body.push(p(`<a href="${STATS(v, campaign)}" style="color: #FF6B35;">${esc(label)}</a>${v2 ? "" : " " + esc(copy.statsNote)}`));
  }
  body.push(signoff(esc(share ? copy.thanks : copy.regards)));
  return emailShell({
    voice: v, lang, title: subject, preheader, heading, body: body.join("\n"),
    expression: achievement ? 2 : 3,
    eyebrow: achievement ? (lang === "nb" ? "Supermodus" : t("dashboard.samTitle")) : undefined,
  });
}

export const EMAIL_TEMPLATES: Record<string, EmailTemplate> = {
  // Sent immediately at signup by /api/send-welcome-email.
  welcome: (v, locale) => {
    const lang = emailLanguage(locale);
    const c = lang === "en" ? undefined : WELCOME_COPY[lang];
    const { subject, preheader } = welcomeInbox(v, lang, false);
    const unknown = v.id === "unknown";
    return emailShell({
      lang,
      eyebrow: c?.welcome ?? "WELCOME TO TIGERTEST",
      voice: v,
      title: subject,
      preheader,
      heading: unknown
        ? c?.find ?? "Pick your test, then test yourself."
        : c?.firstTest ?? `Your first ${practiceLabel(v.shortName)} practice test is waiting.`,
      body: [
        p("{{greeting}}"),
        p(esc(c?.intro ?? "Fear not. Thousands of people have used Tigertest to pass their exams, and the ones who pass on their first try all have one thing in common: they actually tested themselves.")),
        p(esc(c?.review ?? (unknown
          ? "So pick your exam and take one practice test today. The questions you miss are your study list."
          : `So take one ${practiceLabel(v.shortName)} practice test today. The questions you miss are your study list.`))),
        cta(DASH(v, "welcome"), esc(unknown ? c?.find ?? "Find Your Test" : c?.take ?? `Take a ${v.shortName} Practice Test`)),
        signoff(c && esc(c.luck)),
      ].join("\n"),
    });
  },

  // Sent at signup instead of `welcome` when the account was made from /teach
  // (the signup's redirect is a /teach page). The voice is unused: a teacher
  // has no exam yet, and picks one when they make a class.
  welcomeTeacher: (v, locale) => {
    const lang = emailLanguage(locale);
    const c = lang === "en" ? undefined : WELCOME_COPY[lang];
    const { subject, preheader } = welcomeInbox(v, lang, true);
    return emailShell({
      lang,
      eyebrow: c?.teacher ?? "YOUR TEACHER ACCOUNT",
      title: subject,
      preheader,
      heading: c?.welcome ?? "Welcome to Tigertest",
      unsubscribe: false,
      body: [
        p("{{greeting}}"),
        p(esc(c?.ready ?? "Your Tigertest teacher account is ready. Here is how to set up the class you signed up to create.")),
        ul(c?.steps.map(esc) ?? [
          "Make a class and pick the test your students are preparing for.",
          "Share the class link. Students join with the name you know them by, no account needed.",
          "See who practiced, their scores, and the topics and questions your class keeps missing.",
        ]),
        cta(`${SITE}/teach/new?${utm("welcome_teacher")}`, esc(c?.create ?? "Make your first class")),
        p(esc(c?.reply ?? "Questions or ideas? Just reply to this email. It comes straight to me.")),
        signoff(esc(c?.thanks ?? "Thanks,")),
      ].join("\n"),
    });
  },

  // Stalled study. 25+ questions answered, no test completed, idle 6h.
  firstTestReminder: (v, lang) => localizedReminder("firstTestReminder", v, lang) ??
    emailShell({
      voice: v,
      title: EMAIL_INBOX.firstTestReminder(v).subject,
      preheader: EMAIL_INBOX.firstTestReminder(v).preheader,
      heading: "Choose your next study step.",
      body: [
        p("You have started practising. A full test can help you choose what to study next."),
        p(v.id === "sat" ? "Allow 2 hr 14 min of test time, plus the 10-minute break. For a shorter session, choose a skill drill instead." : "Open your dashboard, choose an available practice test, then review your answers."),
        cta(DASH(v, "first_test_reminder"), "Open Practice"),
        signoff(),
      ].join("\n"),
    }),

  // Keep the default safe for readers whose entitlement is not supplied.
  secondTestNudge: (v, lang) => localizedReminder("secondTestNudge", v, lang) ??
    emailShell({
      voice: v,
      title: EMAIL_INBOX.secondTestNudge(v).subject,
      preheader: EMAIL_INBOX.secondTestNudge(v).preheader,
      heading: "Choose your next study step.",
      body: [
        p("Your practice result is a starting point, not an official score."),
        p("Review the answers you missed, practise one topic, then try another test when you are ready."),
        cta(DASH(v, "second_test_nudge"), "Continue Practicing"),
        p(`<a href="${STATS(v, "second_test_nudge")}" style="color: #FF6B35;">${EXAMS_V2.some(e => e.id === v.id) ? "Open your free study plan and mistake notebook" : "See your stats options"}</a>.${EXAMS_V2.some(e => e.id === v.id) ? "" : " Full stats may require paid access."}`),
        signoff(),
      ].join("\n"),
    }),

  // Hit a paywall 1-36h ago and walked away: the one Premium email, sent only
  // because the person opened a locked step. Any exam that sells Premium
  // (the DMV, every v1 exam, the paid v2 exams); the list is that exam's own.
  paywallAbandon: (v, lang) => localizedReminder("paywallAbandon", v, lang) ??
    emailShell({
      voice: v,
      title: EMAIL_INBOX.paywallAbandon(v).subject,
      preheader: EMAIL_INBOX.paywallAbandon(v).preheader,
      heading: "Take another look at {{paywallName}}",
      body: [
        p(
          "You recently opened {{paywallName}}. You can return to your practice when you are ready.",
        ),
        p(
          `<strong style="font-weight: 600;">On ${esc(v.shortName)}, Premium adds:</strong>`,
        ),
        ul(v.premiumBenefits),
        cta(DASH(v, "paywall_abandon"), `Open ${esc(v.shortName)} Practice`),
        p("Check the current price and payment details at checkout."),
        signoff(),
      ].join("\n"),
    }),

  // Sent after confirmed payment. Context identifies the purchase page, not
  // the current exam. Unknown purchase context stays account-wide; v2 study
  // plans are free and must never be presented as a paid unlock.
  purchaseWelcome: (v, lang) => purchaseWelcomeHtml(v, { lang }),

  // 5+ days idle with at least one test completed.
  reengagement: (v, lang) => localizedReminder("reengagement", v, lang) ??
    emailShell({
      voice: v,
      title: EMAIL_INBOX.reengagement(v).subject,
      preheader: EMAIL_INBOX.reengagement(v).preheader,
      heading: EMAIL_INBOX.reengagement(v).subject + ".",
      body: [
        p(
          `Ready for another session? Your ${v.testName} practice is here when you need it.`,
        ),
        p("Choose a practice test or a shorter training session when you are ready."),
        cta(DASH(v, "reengagement"), "Continue Practicing"),
        signoff(),
      ].join("\n"),
    }),

  // Once per account, for the first earned dashboard: DMV, v1 or v2. The
  // campaign supplies that dashboard's voice, not the account's current exam.
  // Avoid fixed counts: v2 dashboards can include extra Basics steps, and
  // the account-wide question count does not describe a single exam.
  superAmazingUnlocked: (v, lang) => localizedReminder("superAmazingUnlocked", v, lang) ??
    emailShell({
      eyebrow: "YOU EARNED THIS",
      expression: 2,
      voice: v,
      title: EMAIL_INBOX.superAmazingUnlocked(v).subject,
      preheader: EMAIL_INBOX.superAmazingUnlocked(v).preheader,
      heading: "You unlocked Super Amazing Mode",
      body: [
        p(
          `You completed every step on your ${v.shortName} dashboard and unlocked Super Amazing Mode. <strong style="font-weight: 600;">You did the work.</strong>`,
        ),
        p(
          "So we turned on the fireworks. You earned them, and retaking a test or practising again will not take them away.",
        ),
        p(
          "You can switch them on or off from the Super Amazing Mode card on your completed dashboard.",
        ),
        cta(DASH(v, "super_amazing"), "Go See The Fireworks"),
        signoff("Genuinely well done,"),
      ].join("\n"),
    }),

  // 20+ days idle with at least one test completed.
  inactiveShareRequest: (v, lang) => localizedReminder("inactiveShareRequest", v, lang) ??
    emailShell({
      voice: v,
      title: EMAIL_INBOX.inactiveShareRequest(v).subject,
      preheader: EMAIL_INBOX.inactiveShareRequest(v).preheader,
      heading: EMAIL_INBOX.inactiveShareRequest(v).subject,
      body: [
        p(
          `What helped in your ${v.testName} practice, and what could work better? Reply to let me know.`,
        ),
        p(
          `If Tigertest helped, <strong style="font-weight: 600;">please share it with a friend</strong>. It helps other learners find practice for their next test.`,
        ),
        cta(
          "https://www.tigertest.io/?utm_source=tigertest&utm_medium=email&utm_campaign=inactive_share",
          "Visit Tigertest",
        ),
        p("If you are still studying, your practice is here when you need it."),
        signoff("Thanks for using Tigertest,"),
      ].join("\n"),
    }),

  // One-off, whole consented base: SAT and ACT launch, then "what should we
  // build next?". DMV readers are mostly 15 to 17, the exact SAT and ACT
  // cohort, so they get the full launch. Everyone else gets one line about it
  // and leads with the question.
  newTests: (v, lang = "en") => {
    const campaign = "sat_act_launch";
    const sat = `${SITE}/sat-practice-test?${utm(campaign)}`;
    const act = `${SITE}/act-practice-test?${utm(campaign)}`;
    const link = (href: string, label: string) =>
      `<a href="${href}" style="color: #1a1a1a; font-weight: 600; text-decoration: underline;">${label}</a>`;
    if (lang !== "en") {
      const { subject, preheader } = announcementInbox("newTests", lang);
      return emailShell({
        voice: v, lang, title: subject, heading: subject, preheader,
        body: [
          cta(sat, "SAT"), cta(act, "ACT"),
          p(`<strong>${esc(preheader)}</strong>`), p(esc(testRequest[lang].note)),
          testRequestButtons(campaign, lang),
          signoff(esc(reportReplyCopy(lang).copy.signoff)),
        ].join("\n"),
      });
    }
    const question = [
      p(
        `<strong style="font-weight: 600;">Now a question.</strong> What test are you studying for next, or what do you wish existed? I'm one person building Tigertest and I build what people ask for. One click:`,
      ),
      testRequestButtons(campaign),
      p("Or just hit reply. I read every one."),
    ];

    if (v.id === "dmv") {
      return emailShell({
    voice: v,
        title: EMAIL_INBOX.newTests().subject,
      preheader: EMAIL_INBOX.newTests().preheader,
        heading: "SAT and ACT, the Tigertest way",
        body: [
          p(
            "You used Tigertest for your permit test. For a lot of you, the next big test is the SAT or ACT, so we built both the same way: a full practice test first, then short drills on exactly what you missed.",
          ),
          ul([
            "The digital SAT, timed and adaptive like the real one",
            "The new 2025 ACT, all four sections",
            "Short skill drills that work on your phone",
          ]),
          cta(sat, "Take a free SAT practice test"),
          p(`Taking the ACT instead? ${link(act, "Try the free ACT practice test")}.`),
          p(
            "Both practice tests and every drill are free. No credit card, no account needed to start.",
          ),
          p("Parent who signed up for your teen? Forward this along."),
          ...question,
          signoff("Thanks,"),
        ].join("\n"),
      });
    }

    const studyingSatOrAct = v.id === "sat" || v.id === "act";
    return emailShell({
    voice: v,
      title: EMAIL_INBOX.newTests().subject,
      preheader: EMAIL_INBOX.newTests().preheader,
      heading: "What should we build next?",
      body: [
        p(
          studyingSatOrAct
            ? `Quick note while you prep for the ${v.shortName}: Tigertest now has both the ${link(sat, "digital SAT")} and the ${link(act, "new 2025 ACT")}, each with a free full-length practice test. Plenty of students take both.`
            : `Quick news: Tigertest now has full-length practice tests for the ${link(sat, "SAT")} and the ${link(act, "ACT")}, built the same way as the ${v.testName}. Got a high schooler at home? The practice tests are free.`,
        ),
        ...question,
        signoff("Thanks,"),
      ].join("\n"),
    });
  },

  // One-off announcement of quizzes (lib/quizzes.ts): the person's own
  // material as a practice test, from Claude or ChatGPT through the MCP
  // server; setup and the account's quizzes are both on /create. Sent by
  // /api/cron/quizzes-launch. Tigertest never pays for the questions.
  quizzesLaunch: (v, lang = "en") => {
    const campaign = "quizzes_launch";
    const create = `${SITE}/create?utm_source=email&utm_campaign=${campaign}`;
    if (lang !== "en") {
      const { subject, preheader } = announcementInbox("quizzesLaunch", lang);
      const quiz = quizCreate[lang];
      const reply = reportReplyCopy(lang).copy;
      return emailShell({
        voice: v, lang, title: subject, heading: subject, preheader,
        body: [
          p(esc(preheader)), ul(quiz.make.map(esc)),
          cta(create, esc(navigationCopy(lang).quiz)),
          p(`<a href="${DASH(v, campaign)}">${esc(reply.cta)}</a>`),
          signoff(esc(reply.signoff)),
        ].join("\n"),
      });
    }
    const link = (href: string, label: string) =>
      `<a href="${href}" style="color: #1a1a1a; font-weight: 600; text-decoration: underline;">${label}</a>`;
    return emailShell({
    voice: v,
      title: EMAIL_INBOX.quizzesLaunch().subject,
      preheader: EMAIL_INBOX.quizzesLaunch().preheader,
      heading: "Turn your notes into a practice quiz",
      body: [
        p(
          `Connect Tigertest to your own ChatGPT or Claude account. Add your notes, a chapter or a syllabus to a chat with Tigertest enabled, say "make this a Tigertest quiz", and you get a link to a real practice test:`,
        ),
        ul([
          "Timed tests",
          "A training set that keeps bringing back what you miss",
          "Flashcards",
          "A practice score to help you choose what to review",
        ]),
        p("Share the link with your study group or class and see who got what."),
        cta(create, "Make a quiz"),
        p(
          `The steps to connect ChatGPT or Claude, and the quizzes you have made, are at ${link(create, "https://www.tigertest.io/create")}.`,
        ),
        p(`Your ${v.testName} practice is still here, unchanged: ${link(DASH(v, campaign), "open your dashboard")}.`),
        signoff("Thanks,"),
      ].join("\n"),
    });
  },
};

// ── The question that got away ───────────────────────────────────────────────
// Sent by /api/cron/exit-question to someone who stopped studying right after
// a question and has not been back for a few days: the question, the answer,
// the why, and a nudge back. Bank text goes into raw HTML, so it is escaped.

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export interface ExitQuestionContent {
  lang?: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  /** Whether they got it right before leaving. */
  isCorrect: boolean;
}

export function exitQuestionSubject(c: ExitQuestionContent, v?: EmailVoice): string {
  const { copy } = studyEmailCopy(c.lang);
  if (copy) return c.isCorrect ? copy.right : copy.wrong;
  if (v) return exitQuestionInbox(v, c.isCorrect).subject;
  return c.isCorrect ? "Keep your practice going" : "A question worth another look";
}

/** Match the app's answer review without inventing an unavailable selected choice. */
function questionCard(v: EmailVoice, c: ExitQuestionContent): string {
  const brand = emailBrand(v.id);
  const { copy } = studyEmailCopy(c.lang);
  const badge = c.isCorrect ? copy?.badgeRight ?? "Correct last time" : copy?.badgeWrong ?? "Incorrect last time";
  const badgeBg = c.isCorrect ? "#f0fdf4" : "#fef2f2";
  const badgeInk = c.isCorrect ? "#166534" : "#991b1b";
  const options = c.options.length ? c.options : c.answer ? [c.answer] : [];
  const rows = options.map((option, index) => {
    const correct = option === c.answer;
    const border = correct ? "#22c55e" : "#d1d5db";
    const fill = correct ? "#f0fdf4" : "#ffffff";
    const color = correct ? "#14532d" : "#6b7280";
    const label = c.options.length ? `${String.fromCharCode(65 + index)})` : "";
    return `<tr><td style="padding: 0 0 12px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border: 2px solid ${border}; border-radius: 8px; background-color: ${fill};"><tr>
<td width="26" valign="top" style="padding: 16px 0 16px 16px; font-size: 18px; font-weight: 700; color: ${color};">${label}</td>
<td style="padding: 16px; font-size: 15px; line-height: 1.5; color: ${color};">${esc(option)}${correct ? `<span style="display: block; font-size: 11px; font-weight: 700; margin-top: 5px; color: #15803d;">${esc(copy?.answer ?? "Correct answer")}</span>` : ""}</td>
</tr></table></td></tr>`;
  }).join("\n");
  const explanation = c.explanation ? `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top: 12px; border: 1px solid ${brand.border}; border-radius: 8px; background-color: ${brand.light};"><tr><td style="padding: 16px;">
<p style="margin: 0 0 8px; color: ${brand.ink}; font-size: 15px; font-weight: 700;">${esc(copy?.explanation ?? "Explanation")}</p>
<p style="margin: 0; color: ${brand.ink}; font-size: 15px; line-height: 1.6;">${esc(c.explanation)}</p>
</td></tr></table>` : "";
  return `<table data-question-review="true" role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin: 24px 0; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #ffffff;"><tr><td style="padding: 20px;">
<span style="display: inline-block; border-radius: 6px; padding: 6px 9px; background-color: ${badgeBg}; color: ${badgeInk}; font-size: 12px; font-weight: 700;">${esc(badge)}</span>
<h2 style="font-size: 20px; line-height: 1.4; margin: 17px 0 20px; color: #111827; font-weight: 700;">${esc(c.question)}</h2>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0">${rows}</table>
${explanation}
</td></tr></table>`;
}

export function exitQuestionEmail(v: EmailVoice, c: ExitQuestionContent): string {
  const campaign = "exit_question";
  const { lang, copy } = studyEmailCopy(c.lang);
  const common = tigerTimeEmailCopy(lang).copy;
  const name = v.id === "unknown" ? "" : `${v.shortName} `;
  const title = exitQuestionSubject(c, v);
  return emailShell({
    lang,
    voice: v,
    eyebrow: copy?.review ?? "PICK UP YOUR PRACTICE",
    title,
    preheader: copy?.reviewPreview ?? exitQuestionInbox(v, c.isCorrect).preheader,
    heading: copy ? title : c.isCorrect ? `Keep your ${name}practice going.` : `A ${name}question worth another look.`,
    body: [
      p(esc(c.isCorrect
        ? copy?.introRight ?? `You got your last ${name}question right. Here is a quick refresher before your next session.`
        : copy?.introWrong ?? `This was the last ${name}question you answered. You did not get it right that time. Here is a quick review.`)),
      questionCard(v, c),
      p(esc(copy?.next ?? (c.isCorrect
        ? "Continue when you are ready. Your next study step can be a small one."
        : "When you are ready, you can continue with another practice session."))),
      cta(DASH(v, campaign), esc(copy ? common.cta : `Continue ${name}Practice`)),
      signoff(copy ? esc(common.signoff) : undefined),
    ].join("\n"),
  });
}

/** What the top prepper email says about one person (lib/topPrepper.ts). */
export interface TopPrepperContent {
  lang?: string;
  /** Questions answered on Tigertest. */
  answers: number;
  /** They have answered more than this percent of people who practise. */
  pct: number;
}

export function topPrepperSubject(c: TopPrepperContent): string {
  const { lang, copy } = studyEmailCopy(c.lang);
  return copy
    ? copy.rank.replace("{pct}", (c.pct / 100).toLocaleString(lang, { style: "percent" }))
    : topPrepperInbox(c.pct).subject;
}

/**
 * Sent by /api/cron/top-prepper. Praise only, no upsell: their own numbers
 * and a button back to their test's dashboard.
 */
export function topPrepperEmail(v: EmailVoice, c: TopPrepperContent): string {
  const { lang, copy } = studyEmailCopy(c.lang);
  const common = tigerTimeEmailCopy(lang).copy;
  const title = topPrepperSubject(c);
  const count = c.answers.toLocaleString(lang === "en" ? "en-US" : lang);
  return emailShell({
    lang,
    voice: v,
    expression: 1,
    eyebrow: copy?.progress ?? "YOU ARE A TOP PREPPER",
    title,
    preheader: copy?.rankPreview ?? topPrepperInbox(c.pct).preheader,
    heading: copy?.praise ?? "You are smashing it.",
    body: [
      p(copy
        ? `<strong style="font-weight: 700;">${esc(copy.count.replace("{count}", count))}</strong> ${esc(title)}${lang === "ja" || lang === "zh" ? "。" : "."}`
        : `I thought you might like to know: you have answered <strong style="font-weight: 700;">${count} practice questions</strong> on Tigertest. That is more than ${c.pct}% of the people who practice here.`),
      p(esc(copy?.cheer ?? "Congrats, and keep up the hard work!")),
      cta(DASH(v, "top_prepper"), esc(v.id === "unknown" ? common.cta : common.ctaNamed.replace("{name}", () => emailExamName(v, lang)))),
      signoff(esc(common.signoff)),
    ].join("\n"),
  });
}

// ── Reply to a "Report this question" report ─────────────────────────────────
// Sent by /api/cron/report-replies once a report is settled, whatever the
// outcome (lib/reportOutcome.ts): fixed (thanks, you were right), right (here
// is why the key stands), kept (no source confirmed a problem, it stays for
// now) or removed (the question is gone, nothing to quote).

export interface ReportReplyContent {
  outcome: "fixed" | "right" | "kept" | "removed";
  question: string;
  answer: string;
  explanation: string;
  /** The language the student reported in; English when unknown. */
  lang?: string;
}

function reportReplyParts(c: ReportReplyContent) {
  const { lang, copy } = reportReplyCopy(c.lang);
  const by = {
    fixed: { subject: copy.subjectFixed, pre: copy.preFixed, head: copy.headFixed, intro: copy.introFixed, outro: copy.outroFixed, expression: 1 },
    right: { subject: copy.subjectRight, pre: copy.preRight, head: copy.headRight, intro: copy.introRight, outro: copy.outroRight, expression: 3 },
    kept: { subject: copy.subjectKept, pre: copy.preKept, head: copy.headKept, intro: copy.introKept, outro: copy.outroRight, expression: 3 },
    removed: { subject: copy.subjectRemoved, pre: copy.preRemoved, head: copy.headRemoved, intro: copy.introRemoved, outro: copy.outroFixed, expression: 1 },
  } as const;
  return { lang, copy, ...by[c.outcome] };
}

export function reportReplySubject(c: ReportReplyContent): string {
  return reportReplyParts(c).subject;
}

/** Transactional: they asked us something, so no unsubscribe link. */
export function reportReplyEmail(v: EmailVoice, c: ReportReplyContent): string {
  const { lang, copy, subject, pre, head, intro, outro, expression } = reportReplyParts(c);
  const quoted = c.outcome !== "removed" && !!c.question;
  const quote = `              <p style="margin: 0 0 17px; padding: 14px 16px; background-color: #f5f7f7; border-radius: 10px; color: #1a1a1a; font-size: 15px; line-height: 1.6;">${esc(c.question)}${c.answer ? `<br><strong style="font-weight: 700;">${esc(copy.answer)}: ${esc(c.answer)}</strong>` : ""}</p>`;
  return emailShell({
    voice: v,
    expression,
    eyebrow: copy.eyebrow,
    title: subject,
    preheader: pre,
    heading: head,
    unsubscribe: false,
    lang,
    footerNote: copy.footer,
    privacyLabel: copy.privacy,
    body: [
      p(esc(intro)),
      quoted ? quote : "",
      quoted && c.explanation ? p(`${c.outcome === "fixed" ? "" : `<strong style="font-weight: 700;">${esc(copy.why)}:</strong> `}${esc(c.explanation)}`) : "",
      p(esc(outro)),
      cta(DASH(v, "report_reply"), esc(v.id === "unknown" ? copy.cta : copy.ctaNamed.replace("{name}", () => emailExamName(v, lang)))),
      signoff(esc(copy.signoff)),
    ].filter(Boolean).join("\n"),
  });
}

// ── Tiger Time winner (app/api/cron/tiger-time) ─────────────────────────────
// One email, to the day's winner. Transactional: no unsubscribe link.

export const TIGER_TIME_SUBJECT = "You won Tiger Time 🏆";

export interface TigerTimeContent {
  firstName: string | null;
  /** First-try correct answers that won the day. */
  correct: number;
  /** The Tiger Time day won, YYYY-MM-DD (Eastern time). */
  day: string;
  /** The winner's interface language (users/{uid}.language); English when unknown. */
  lang?: string;
}

/** "Tuesday, November 24" for a Tiger Time day, in the given language. */
export function tigerTimeDate(day: string, lang = "en"): string {
  const locale = lang === "en" ? "en-US" : lang;
  return new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${day}T12:00:00Z`));
}

/** The subject line in the winner's language. */
export function tigerTimeSubject(lang?: string): string {
  return tigerTimeEmailCopy(lang).copy.subject;
}

export function tigerTimeEmail(v: EmailVoice, c: TigerTimeContent): string {
  const { lang, copy } = tigerTimeEmailCopy(c.lang);
  const date = tigerTimeDate(c.day, lang);
  const count = c.correct.toLocaleString(lang === "en" ? "en-US" : lang);
  const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");
  const won = fill(esc(copy.won).replace(/&lt;strong&gt;/g, '<strong style="font-weight: 700;">').replace(/&lt;\/strong&gt;/g, "</strong>"), {
    date: esc(date),
    count,
  });
  return emailShell({
    voice: v,
    expression: 1,
    eyebrow: "TIGER TIME",
    title: copy.subject,
    preheader: fill(copy.preheader, { count, date }),
    heading: copy.heading,
    unsubscribe: false,
    lang,
    footerNote: fill(copy.footer, { date }),
    privacyLabel: reportReplyCopy(lang).copy.privacy,
    body: [
      p(c.firstName ? esc(fill(copy.hi, { name: c.firstName })) : esc(copy.hiThere)),
      p(won),
      p(esc(copy.congrats)),
      p(esc(copy.again)),
      cta(DASH(v, "tiger_time"), esc(v.id === "unknown" ? copy.cta : fill(copy.ctaNamed, { name: emailExamName(v, lang) }))),
      signoff(esc(copy.signoff)),
    ].join("\n"),
  });
}

// ── The 1,000,000th question (lib/server/millionth) ──────────────────────────
// One email, to one person. Transactional: no unsubscribe link.

export function millionthSubject(lang?: string): string {
  return `${MILLIONTH_COPY[emailLanguage(lang)].title} 🎉`;
}

export const MILLIONTH_SUBJECT = millionthSubject("en");

export function millionthEmail(v: EmailVoice, c: { firstName: string | null; alreadyPremium: boolean; lang?: string }): string {
  const lang = emailLanguage(c.lang);
  const copy = MILLIONTH_COPY[lang];
  const common = tigerTimeEmailCopy(lang).copy;
  // The celebration banner contains English text. Other languages get the tiger.
  // The button still goes to the dashboard of the test they last studied.
  return emailShell({
    lang,
    expression: 1,
    banner: lang === "en" ? {
      src: `${SITE}/email/million-questions.jpg`,
      alt: "Tigertest tigers celebrating 1,000,000 questions answered, now with 500 tests",
      width: 512,
      height: 270,
    } : undefined,
    eyebrow: copy.label,
    title: millionthSubject(lang),
    preheader: c.alreadyPremium ? copy.thanks : copy.preheader,
    heading: lang === "en" ? `${copy.title}.` : copy.title,
    unsubscribe: false,
    footerNote: copy.footer,
    body: [
      p(emailGreeting(lang, c.firstName)),
      p(esc(copy.intro)),
      p(c.alreadyPremium ? esc(copy.already) : `<strong style="font-weight: 700;">${esc(copy.prize)}</strong> ${esc(copy.unlocks)}`),
      cta(DASH(v, "millionth"), esc(common.cta)),
      p(esc(copy.thanks)),
      signoff(esc(common.signoff)),
    ].join("\n"),
  });
}

// ── Checkout recovery ────────────────────────────────────────────────────────
// Sent by the Stripe webhook (checkout.session.expired) to a signed-in buyer
// who opened checkout and left without paying (lib/checkoutRecovery.ts). The
// button is Stripe's recovery link, which reopens the same checkout.

export function checkoutRecoveryEmail(v: EmailVoice, recoveryUrl: string, language?: Language): string {
  const lang = emailLanguage(language);
  const copy = lang === "en" ? null : CHECKOUT_COPY[lang];
  const inbox = recoveryInbox(v, lang);
  const benefits = emailPremiumBenefits(v, lang);
  return emailShell({
    lang,
    voice: v,
    eyebrow: copy?.recoveryLabel ?? "YOUR CHECKOUT",
    title: inbox.subject,
    preheader: inbox.preheader,
    heading: copy?.pending ?? "Your checkout is still here",
    body: [
      p(copy?.unfinished ?? "You started checking out for Tigertest Premium but didn't finish. No payment was taken."),
      ...(benefits.length
        ? [p(`<strong style="font-weight: 600;">${copy?.practice(esc(emailExamName(v, lang))) ?? `On ${esc(v.shortName)}, Premium adds:`}</strong>`), ul(benefits)]
        : []),
      p(copy?.terms ?? "It's one payment, no subscription. If you'd like to finish, this link opens the same checkout again:"),
      cta(esc(recoveryUrl), copy?.complete ?? "Finish checking out"),
      p(copy?.reply ?? "If something went wrong at checkout, just reply and tell me. It comes straight to me."),
      signoff(copy?.thanks ?? "Thanks,"),
    ].join("\n"),
  });
}

// ── Co-teacher invite (app/api/classes/[code]/teachers) ─────────────────────
// A class owner invited this address to co-teach. Transactional: no unsubscribe link.

export interface ClassInviteContent {
  translation?: ReturnType<typeof import("./server/classInviteCopy").classInviteCopy>;
  inviterName: string;
  className: string;
  examName: string;
  school: string;
  /** https://www.tigertest.io/teach/invite/<token> */
  url: string;
}

export function classInviteSubject(c: Pick<ClassInviteContent, "inviterName" | "className" | "translation">): string {
  return c.translation?.subject ?? `${c.inviterName} invited you to co-teach ${c.className} on Tigertest`;
}

export function classInviteEmail(c: ClassInviteContent): string {
  const where = [c.examName, c.school].filter(Boolean).map(esc).join(", ");
  const tr = c.translation;
  if (tr) {
    return emailShell({
      lang: tr.language,
      eyebrow: tr.heading,
      title: tr.subject,
      preheader: tr.body,
      heading: tr.subject,
      unsubscribe: false,
      footerNote: tr.footer,
      privacyLabel: tr.privacy,
      body: [
        where ? p(where) : "",
        p(esc(tr.body)),
        cta(`${c.url}?${utm("class_invite")}`, esc(tr.accept)),
        p(esc(tr.expiry)),
      ].join("\n"),
    });
  }
  return emailShell({
    eyebrow: "CO-TEACHER INVITE",
    title: classInviteSubject(c),
    preheader: `See who practiced, their scores and what the class keeps missing.`,
    heading: `Co-teach ${c.className}`,
    unsubscribe: false,
    body: [
      p(`${esc(c.inviterName)} added you as a co-teacher of <strong style="font-weight: 700;">${esc(c.className)}</strong>${where ? ` (${where})` : ""} on Tigertest.`),
      p(`As a co-teacher you see the class page: who practiced, their practice test scores, the topics the class is weakest on and every question they missed. It's free.`),
      cta(`${c.url}?${utm("class_invite")}`, "Join as co-teacher"),
      p(`The link works once and expires in 14 days. If you weren't expecting this, you can ignore it.`),
      signoff("Thanks,"),
    ].join("\n"),
  });
}

// ── Gift Premium (lib/gift.ts, lib/server/gifts.ts) ─────────────────────────
// Service mail about a gift someone paid for: no unsubscribe link. Buyer text
// (names, the note) is escaped; the note keeps its line breaks.

export interface GiftEmailContent {
  lang?: Language;
  /** lib/giftOccasions.ts id, or null. */
  occasion?: string | null;
  fromName: string;
  recipientName: string;
  recipientEmail: string;
  message: string;
  /** https://www.tigertest.io/g#K7QM-9XPD-RT3W */
  claimUrl: string;
  /** The bare code, K7QM9XPDRT3W. */
  code: string;
  /** "Thursday, December 25", or null when it goes out now. */
  sendDateLabel: string | null;
}

const giftCodeLabel = (code: string) => esc(code.match(/.{1,4}/g)?.join("-") ?? code);

function giftNote(c: Pick<GiftEmailContent, "message" | "fromName">): string {
  if (!c.message) return "";
  return `              <table role="presentation" style="margin: 4px 0 22px; border-collapse: collapse; width: 100%;"><tr><td style="border-left: 4px solid #FF6B35; padding: 4px 0 4px 16px; color: #3d5155; font-size: 17px; line-height: 1.6; font-style: italic;">
                ${esc(c.message).replace(/\n/g, "<br>")}<br><span style="font-style: normal; font-size: 14px; color: #64777b;">${esc(c.fromName)}</span>
              </td></tr></table>`;
}

function giftHeading(c: Pick<GiftEmailContent, "recipientName" | "occasion" | "lang">): string {
  const t = giftEmailCopy(c.lang);
  if (t) return [c.recipientName, giftGreeting(t, c.occasion) || t.gift].filter(Boolean).join(" · ");
  const greeting = giftOccasion(c.occasion)?.greeting;
  if (greeting) return c.recipientName ? `${greeting}, ${c.recipientName}!` : `${greeting}!`;
  return c.recipientName ? `${c.recipientName}, you've got a gift.` : "You've got a gift.";
}

export function giftRecipientSubject(c: Pick<GiftEmailContent, "fromName" | "occasion" | "lang">): string {
  const t = giftEmailCopy(c.lang);
  if (t) return [giftGreeting(t, c.occasion), t.from(c.fromName), "🎁"].filter(Boolean).join(" ");
  const o = giftOccasion(c.occasion);
  return `${c.fromName} gave you Tigertest Premium${o ? ` ${o.forLabel}` : ""} 🎁`;
}

export function giftRecipientEmail(c: GiftEmailContent): string {
  const t = giftEmailCopy(c.lang);
  const claim = c.claimUrl.replace("#", `?${utm("gift")}#`);
  return emailShell({
    lang: c.lang,
    tiger: { src: `${SITE}${giftTigerEmailPath(c.occasion)}`, alt: t?.alt ?? "Tigertest tiger holding a gift" },
    eyebrow: t?.gift ?? "A GIFT FOR YOU",
    expression: 1,
    title: giftRecipientSubject(c),
    preheader: t?.unlocks[0] ?? "Practice tests, extra training sets and full stats on every test on Tigertest.",
    heading: giftHeading(c),
    unsubscribe: false,
    footerNote: t?.from(c.fromName) ?? `You got this email because ${c.fromName} bought you a Tigertest Premium gift.`,
    body: t ? [
      p(esc(t.from(c.fromName))),
      giftNote(c),
      giftUnlocks(t),
      cta(claim, t.claim),
      p(`${esc(t.redeem)} ${SITE}/g`),
      p(`${esc(t.code)}: <strong style="letter-spacing: 1px;">${giftCodeLabel(c.code)}</strong>`),
      signoff(t.thanks),
    ].filter(Boolean).join("\n") : [
      p(`<strong style="font-weight: 700;">${esc(c.fromName)}</strong> gave you Tigertest Premium${giftOccasion(c.occasion) ? ` ${esc(giftOccasion(c.occasion)!.forLabel)}` : ""}: a one-time unlock, no subscription, on every practice test on Tigertest.`),
      giftNote(c),
      p("Premium adds the extra training sets and practice tests, timed mock exams where a test has them, and your full stats, on over 600 exams."),
      cta(claim, "Claim your gift"),
      p(`Tap the button, then sign in or make a free account. Premium goes on that account, on every device you sign in on. The gift does not expire. Your gift code is <strong style="font-weight: 700; letter-spacing: 1px;">${giftCodeLabel(c.code)}</strong>, if you ever need to type it in at ${SITE}/g.`),
      signoff("Happy studying,"),
    ].filter(Boolean).join("\n"),
  });
}

export function giftReceiptSubject(c: Pick<GiftEmailContent, "recipientEmail" | "lang">): string {
  const t = giftEmailCopy(c.lang);
  if (t) return `${t.receipt} · ${c.recipientEmail}`;
  return `Your Tigertest Premium gift for ${c.recipientEmail}`;
}

export function giftReceiptEmail(c: GiftEmailContent): string {
  const t = giftEmailCopy(c.lang);
  const delivery = t ? (c.sendDateLabel ? `${c.sendDateLabel} · ${t.later}` : t.now) : null;
  return emailShell({
    lang: c.lang,
    tiger: { src: `${SITE}${giftTigerEmailPath(c.occasion)}`, alt: t?.alt ?? "Tigertest tiger holding a gift" },
    eyebrow: t?.receipt ?? "GIFT CONFIRMATION",
    expression: 1,
    title: giftReceiptSubject(c),
    preheader: delivery ?? (c.sendDateLabel ? `We'll email it on ${c.sendDateLabel}.` : "We've emailed it to them."),
    heading: t?.paid ?? "Your gift is on its way.",
    unsubscribe: false,
    body: t && delivery ? [
      p(`<strong>${esc(c.recipientEmail)}</strong><br>${esc(delivery)}`),
      giftNote(c),
      p(esc(t.keep)),
      p(`${esc(t.code)}: <strong style="letter-spacing: 1px;">${giftCodeLabel(c.code)}</strong><br>${SITE}/g`),
      p(esc(t.decline)),
      signoff(t.thanks),
    ].filter(Boolean).join("\n") : [
      p(`Thank you! Your Tigertest Premium gift for <strong style="font-weight: 600;">${esc(c.recipientEmail)}</strong> is paid for.`),
      p(c.sendDateLabel
        ? `We'll email it to them on <strong style="font-weight: 600;">${esc(c.sendDateLabel)}</strong> at about 8am your time, with your note and a button to claim it.`
        : "We've just emailed it to them, with your note and a button to claim it."),
      giftNote(c),
      p("Want to hand it over yourself, in a card or a message? Here is the gift code. Anyone with it can claim the gift once, so keep it to the two of you."),
      p(`Gift code: <strong style="font-weight: 700; letter-spacing: 1px;">${giftCodeLabel(c.code)}</strong> (they can type it in at ${SITE}/g)`),
      p("If they already have Premium, they can turn the gift down when they open it and we'll refund you. Reply to this email if anything looks wrong and a human will read it."),
      signoff("Thanks,"),
    ].filter(Boolean).join("\n"),
  });
}

export function giftRefundedSubject(lang?: Language): string {
  const t = giftEmailCopy(lang);
  return t ? `Tigertest · ${t.refund}` : "Your Tigertest gift was refunded";
}

export function giftRefundedEmail(c: Pick<GiftEmailContent, "recipientEmail" | "lang">): string {
  const t = giftEmailCopy(c.lang);
  return emailShell({
    lang: c.lang,
    eyebrow: t ? "Tigertest Premium" : "GIFT REFUNDED",
    title: giftRefundedSubject(c.lang),
    preheader: t?.why ?? "They already had Premium, so we refunded you.",
    heading: t?.refund ?? "We refunded your gift.",
    unsubscribe: false,
    body: t ? [
      p(`<strong>${esc(c.recipientEmail)}</strong><br>${esc(t.why)}`),
      p(esc(t.refundTime)),
      signoff(t.thanks),
    ].join("\n") : [
      p(`The Tigertest Premium gift you sent to <strong style="font-weight: 600;">${esc(c.recipientEmail)}</strong> went to someone who already has Premium, so they turned it down and we refunded you in full.`),
      p("The refund goes back to the card you paid with and usually shows on your statement within 5 to 10 business days. It was a lovely thought all the same."),
      signoff("Thanks,"),
    ].join("\n"),
  });
}

// ── Gift season campaign (/api/cron/gift-occasions) ─────────────────────────
// Before a market's gift season (lib/giftOccasions.ts): Premium can be given
// to someone else. Marketing mail: consent, unsubscribe link, from John.

/** The /gift "What Premium unlocks" list, as email (accent ticks follow the exam theme). */
function giftUnlocks(t: ReturnType<typeof giftEmailCopy>): string {
  const rows = (t?.unlocks ?? GIFT_UNLOCKS).map((u) =>
    `<tr><td style="width: 26px; vertical-align: top; padding: 4px 0; color: #FF6B35; font-weight: 700; font-size: 16px;">&#10003;</td><td style="padding: 4px 0; color: #3d5155; font-size: 15px; line-height: 1.5;">${esc(u)}</td></tr>`).join("");
  return `              <p style="margin: 6px 0 8px; font-size: 11px; letter-spacing: 1.4px; font-weight: 700; color: #FF6B35;">${esc(t?.benefits ?? "WHAT PREMIUM UNLOCKS")}</p>
              <table role="presentation" style="border-collapse: collapse; margin: 0 0 8px;">${rows}</table>`;
}

/** forLabel: "this holiday season", "for Diwali". */
export function giftSeasonSubject(forLabel: string, lang?: Language, occasion?: string): string {
  const t = giftEmailCopy(lang);
  if (t) return [giftGreeting(t, occasion), t.give, "🎁"].filter(Boolean).join(" ");
  return `Give Tigertest Premium ${forLabel} 🎁`;
}

export function giftSeasonEmail(v: EmailVoice, o: { id: string; name: string; forLabel: string; dateLabel: string; greeting: string | null; holidays?: boolean; lang?: Language }): string {
  const t = giftEmailCopy(o.lang);
  const campaign = `gift_${o.id.replace(/-/g, "_")}`;
  const gift = `${SITE}/gift?occasion=${encodeURIComponent(o.id)}&${utm(campaign)}`;
  return emailShell({
    lang: o.lang,
    eyebrow: t?.give ?? `${o.name.toUpperCase()} GIFTS`,
    tiger: { src: `${SITE}${giftTigerEmailPath(o.id)}`, alt: t?.alt ?? "Tigertest tiger holding a gift" },
    expression: 1,
    voice: v,
    title: giftSeasonSubject(o.forLabel, o.lang, o.id),
    preheader: t?.pitch ?? "Know someone studying for a test? Send them Premium, on the day.",
    heading: t?.who ?? "Know someone studying for a test?",
    body: [
      p(esc(t?.pitch ?? GIFT_PITCH)),
      giftUnlocks(t),
      cta(gift, t?.send ?? "Send a gift"),
      p(esc(t?.resume ?? "Thanks for studying with Tigertest. If you are still preparing yourself, your practice is right where you left it.")),
      signoff(t ? esc(giftGreeting(t, o.id) || t.thanks) : `${esc(o.greeting ?? "Happy holidays")},`),
    ].join("\n"),
  });
}
