"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, GraduationCap, X } from "lucide-react";
import { teachOutreach } from "@/i18n/teachOutreach";
import { navigationCopy } from "@/i18n/navigation";
import { useTranslation } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { getMemberships } from "@/lib/classProgress";
import { trackTeachNudge } from "@/lib/teachTracking";

// A footer row inside a dashboard hero that tells students teachers can run
// free classes at /teach. It appears on the first dashboard view after a step
// turns green, only on exams people usually study for with an instructor
// (DMV and the self-study tests are left out). X hides it until the next
// green step; a copy or a tap on the link, or a third close, ends it for good.
// Shown, copied and tapped are counted for the /admin Teachers tab (lib/teachTracking).
// Never shown to class members or to teachers. Device-local, never synced.

// Families by id; state versions count as their family (variantOf).
const TEACHER_LED = new Set([
  "autraffic",
  "generalappraiser",
  "krdrive",
  "aucada",
  "krhist",
  "usmnn",
  "uswhnp",
  "usnicu",
  "pebcpharm",
  "pebctech",
  "indra",
  "series27",
  "cpco",
  "ukpplperf",
  "ciilm1",
  "feenv",
  "petfs",
  "fechem",
  "calpccle",
  "ukpplhpl",
  "ukpplnav",
  "fmcsame",
  "ukpplmet",
  "arrtnmt",
  "arrtthr",
  "fdnyg60",
  "hazmatops",
  "faafia",
  "calmftle",
  "uscgrules",
  "dp600",
  "sc401",
  "calcswle",
  "nbrcrt",
  "abrcore",
  "cfer",
  "huvadasz",
  "mpje",
  "personallines",
  "onmortgage",
  "uscgoiler",
  "uscgab",
  "faacfii",
  "dp700",
  "cabc4",
  "sfsales",
  "md102",
  "ab650",
  "sacme1b",
  "hkmpfe",
  "ccm",
  "gcworkspace",
  "nabcep",
  "jpjdla",
  "nold",
  "jpip",
  "nolv",
  "fdnya35",
  "snhd",
  "casktrailer",
  "caskair",
  "caskbus",
  "cask2",
  "cask1",
  "cask4",
  "cask3",
  "ukham",
  "ieelect2",
  "carssheet",
  "carsmill",
  "accalw",
  "ukecs",
  "coa",
  "flcam",
  "carshdet",
  "nccercore",
  "ardmsabd",
  "nasmcnc",
  "cslbb",
  "medsurgbc",
  "faaamg",
  "cacsc2",
  "attheorie",
  "gcpace",
  "amccat",
  "usmle1",
  "cam1",
  "ukcpc2",
  "caific",
  "az305",
  "aucapstone",
  "cswip",
  "ftcegk",
  "pmhnp",
  "pl300",
  "ncccooverhead",
  "ncccotower",
  "ncccotelescopic",
  "ncccolattice",
  "cpo",
  "huhorgasz",
  "nodrosje",
  "nojeger",
  "nosamfunn",
  "nomc",
  "nobat",
  "sgsecurity",
  "flpersonal",
  "nycfood",
  "hazwoper",
  "ncccorigger",
  "isaarborist",
  "ihsile",
  "sgbcp",
  "nabnha",
  "nbefuneral",
  "arrtmammo",
  "ncle",
  "abo",
  "carssteam",
  "accama",
  "uk2391",
  "faaamp",
  "ukaat3",
  "fnp",
  "ai200",
  "ffii",
  "acsmcpt",
  "auasbestos",
  "ukefaw",
  "ukpts",
  "nalacp",
  "faafoi",
  "cpp",
  "cacsc1",
  "desbf",
  "rydayskip",
  "asa101",
  "wset3",
  "uscgoupv",
  "defisch",
  "nyccw",
  "maltc",
  "njcarry",
  "ilccl",
  "caccw",
  "txltc",
  "hkeaqe",
  "sghi",
  "ardmsspi",
  "nzsitesafe",
  "bloodborne",
  "uksiacctv",
  "uksiaguard",
  "armedguard",
  "otr",
  "cota",
  "ukcitbmap",
  "tsc",
  "cmsrn",
  "sphr",
  "mpre",
  "cslblaw",
  "fdnyf03",
  "ukwolvph",
  "ccnpencor", "pspo", "pmiacp", "safe", "hvacjourney", "plumberjourney", "waterop", "wastewaterop", "ukcemap2",
  "dispatcher",
  "realestatebroker",
  "frcivique",
  "deeinb",
  "esccse",
  "frvtc",
  "zafirearm",
  "plaplik",
  "pllek",
  "plbron",
  "nlvca",
  "nlwft",
  "appraiser",
  "nccco",
  "hknurse",
  "cacore",
  "cahunteron",
  "cabcguard",
  "nzboat",
  // High school and intro IT courses (CompTIA Tech+)
  "techplus",
  // Server administration courses (CompTIA Server+)
  "serverplus",
  // Data analytics courses and bootcamps (CompTIA Data+)
  "dataplus",
  // Cloud administration courses and bootcamps (CompTIA Cloud+)
  "cloudplus",
  // Cisco Networking Academy classes (CCST Networking)
  "ccst",
  // Azure administrator courses and bootcamps (AZ-104)
  "az104",
  // Azure data fundamentals courses (DP-900)
  "dp900",
  // Microsoft security operations courses and SOC bootcamps (SC-200)
  "sc200",
  // Entry-level cybersecurity courses and bootcamps (ISC2 CC)
  "isc2cc",
  "nccptcpt",
  "cehrs",
  "cpcta",
  "pance",
  "hspacis",
  "mace",
  "ncma",
  "cmaa",
  "cbspd",
  "ascpmlt",
  "nzham",
  "auham",
  "cahambasic",
  "grol",
  "hamgeneral",
  "cadc",
  "ascppbt",
  "rpt",
  "ncpt",
  "hspachl",
  "hspacer",
  "bcaba",
  "qabaabat",
  "bcba",
  // US: FCS teacher preparation and FCS programs (AAFCS HNFS)
  "aafcs",
  // US: massage therapy schools (FSMTB MBLEx)
  "mblex",
  // US: automotive technology programs (ASE A1-A8)
  "ase",
  "aseg1",
  // US: emergency nursing CEN review courses
  "cen",
  // Spain: academias de oposiciones and accredited security training centres
  "espolicia", "esguardia", "esvigilante",
  // Germany: AdA courses, 34a preparation courses and Heilpraktikerschulen
  "deaevo", "de34a", "deheilpr", "dejagd",
  "frcaces",
  // Portugal: TVDE driver initial courses and private security training providers
  "pttvde", "ptvigil",
  // Sweden: jägarexamen courses, SFI and samhällsorientering classes, högskoleprovet courses
  "sejakt", "semedb", "sehp",
  // Saudi Arabia: secondary schools and Qudurat (GAT) prep courses
  "qudurat",
  // Denmark: jagttegnskurser, and language school (sprogcenter) courses for the citizenship and residence tests
  "dkjagt", "dkindfoed", "dkmedborger",
  // Italy: Italian language school courses for CILS and CELI
  "itcils", "itceli", "ita2", "itcilsb2",
  // Finland: Hygiene Passport courses, metsästäjävalmennuskurssit
  "fihygiene", "fihunt",
  // Hungary: Red Cross and driving school first aid courses, hatósági képzés courses for insurance intermediaries
  "huelsoseg", "hubizt",
  // Romania: meditații and UMF admission prep courses, rezidențiat prep courses
  "roadmed", "rorezid",
  // Greece: KEMEA-contracted training centres for private security personnel, insurers' and training providers' preparation programmes for the Bank of Greece certification
  "grsecurity", "grinsure",
  // Belgium: toelatingsexamen preparation courses, insurer and bank academies
  "betoelating", "befsmavz",
  // Malta: approved taxi training providers and private guard course providers
  "mtlptv", "mttaxi", "mtguard",
  // Healthcare programs
  "cdm", "cst", "crcst", "htl", "cna", "ptcb", "phleb", "ccma", "cet", "danb", "danbrhs", "danbice", "cpr", "nclex", "nclexpn", "emr", "emt", "aemt", "paramedic", "teas", "hesi", "vtne",
  "ukfaw", "ukcare",
  "rexpn", "capsw", "casfa",
  "aufirstaid", "ausecurity", "nzfirstaid", "nzforklift",
  "gulfrn",
  "aedhapharm",
  "gulfmd",
  // High school, military and college classes
  "ged", "hiset", "tabe", "cbest", "sat", "act", "asvab", "afoqt", "secplus", "securityx", "servicenowcsa", "sscp", "aplus", "aws", "awssaa", "awssap", "awsaif", "awsdva", "snowpro", "az900", "ai901", "pl900", "ccna", "jncia", "pmp", "gcsemaths", "osslt", "naplan", "nswsel",
  "gcsehigher", "gcsescience", "gcsecs", "fsmaths",
  "eqao9", "staareng1",
  "naplan7", "vicsel", "hscmaths",
  // Primary school classes
  "timestables", "ks2", "elevenplus", "ocnsw", "mapgrowth", "staarbio","shsat","hspt", "cogat", "ssat", "isee",
  // Texas high school end-of-course classes
  "staaralg1",
  // Trade schools, pre-licensing courses and instructor-led certifications
  "cdl", "cdlx", "moto", "osha", "osha30", "forklift", "epa608", "epa609", "foodmgr", "security", "lifeguard", "hunter", "cosmetology",
  "realestate", "insurance", "pnc", "ham", "hamextra", "civics",
  "uksia", "uk18ed", "ukgas", "ukplumb", "ukwater", "ukbregs", "ukrbi", "ukplumb", "ukg3", "ukwater", "ukdsc1", "capal", "caelec", "auwhite",
  "cscs", "ukfood", "ukfood3", "ukhs2", "ukaplh",
  "caauto", "caplumb", "cagas3", "cacarp", "caweld", "carscook", "carshair", "carsrefrig", "carstruck", "cawhmis", "caguard", "caabguard", "oacp",
  "aursa", "aurcg", "aufss", "auforklift", "auwah",
  "uklitu", "cacit", "aucit",
  // Next 30 batch (October 2026)
  "rbt", "cpc", "cca", "rhit", "aswb", "arrt", "arrtct", "arrtmri", "nce", "jelec", "masterelec", "barber", "ffi", "police", "corrections", "faapvt", "faaifr", "faacax",
  "psat", "praxis", "gre", "gmat", "lsat", "iimcat", "ieltsread", "toeflread", "toeicread", "mcat", "dat", "naplex", "netplus", "linuxplus", "cysa", "cissp", "cism", "crisc", "gcdl", "gcppca", "gcppde", "itil", "istqb", "cobit", "prince2", "psm", "capm", "projectplus",
  "psat", "praxis", "gre", "gmat", "lsat", "iimcat", "ieltsread", "toeflread", "mcat", "dat", "naplex", "netplus", "cysa", "ceh", "cissp", "gcdl", "gcppca", "itil", "psm", "capm",
  "ssccgl", "rrbntpc", "ctet", "ibpspo",
  "osssc", "rrbgroupd", "sscgd", "sscchsl", "sscmts", "uppolice", "ibpsclerk", "jnvst", "vidyagyan", "jambeng", "appsych",
  // Next-100 batch 2 (November 2026)
  "sbipo", "sbiclerk", "ibpsrrb", "delhipolice", "biharpolice", "rajpolice", "mppolice", "jkssbja", "tgsi", "apush", "apbio", "apitalian", "phcse",
  // Next-100 batch 3 (November 2026)
  "upscse", "nda", "agniveer", "agniveervayu", "rrbalp", "inrrn", "rpfconst", "ssccpo", "apworld", "aplang", "phlet",
  // Next-100 batch 4 (November 2026)
  "neet", "jeemain", "mhtcet", "kcet", "cuet", "ugcnet", "reet", "uptet", "aissee", "aphug", "apcalcab",
  // Next-100 batch 5 (November 2026)
  "jambmath", "wasscemath", "jambbio", "jambchem", "jambphys", "jamblit", "apcsp", "wassceeng", "apgov", "ngpolice", "trcnpqe",
  // Next-20 batch B (November 2026)
  "cma", "rma", "nbdhe", "inbde", "nptepta", "nptept", "aatl2", "accafa",
  // Next-20 batch C (November 2026)
  "faaama",
  "ukr01",
  "ukif1",
  "hklesfi7",
  "hklesfi8",
  "txpersonal",
  "ccht",
  "schoolbus",
  "nyctlc", "sgpgi", "fllifeonly", "flhealth", "txlifeonly",
  "aswbclin", "ncmhce", "phr", "shrmcp", "aphr", "ccs", "rhia", "rdexam", "cemap",
  // Build run (November 2026)
  "fpc",
  // Next-20 batch (November 2026)
  "ccrn",
  // International batch 1 (November 2026)
  "nzlcq", "aesira", "aerera", "kenck",
  "pknle", "pkpnmc", "zapsira", "punjabpolice",
  // International batch 4 (November 2026)
  "iesafepass", "iepsa", "nzsfe", "nzensf", "nziqn", "sgvl", "sgsnb",
  "iesafepass", "iepsa", "iehcap", "nzsfe", "nzensf", "nziqn", "sgvl",
  "iesafepass", "iepsa", "nzsfe", "nzensf", "nziqn", "sgvl",
  // Build-tests run (Nov 16 2026)
  "nzrealestate",
  "nzsecurity",
  "nzrealestate", "caairbrake",
  // International batch 2 (November 2026): the PRC board exams and the criminology board exam
  "phnle", "phmedtech", "phpharm", "phmidwife", "phpsychom", "phcle", "phrebroker",
  "nailtech",
  "sfpd1", "sfappbuilder",
  "excpt",
  "acls",
  "pals",
  "cct",
  "crat",
  "cnor",
  "contractorlaw",
  "natecore",
  "r410a",
  "backflow",
  "pesticide",
  "bowhunter",
  "atvsafety",
  "trapper",
  "ieplumbt2",
  "cpb",
  "coc",
  "cbcs",
  "lmrt",
  "hha",
  "ctec",
  "aswbbach",
  "crc",
  "ascpmls",
  "ascpht",
  "esthetician",
]);

export function isTeacherLedExam(id: string): boolean {
  return TEACHER_LED.has(id);
}

const STORAGE_KEY = "tigertest-teach-nudge";
const MAX_CLOSES = 3;
const LINK = "/teach?ref=green";

type NudgeState = { seen: Record<string, number>; closes: number; done: boolean };

function read(): NudgeState {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return { seen: raw.seen ?? {}, closes: raw.closes ?? 0, done: !!raw.done };
  } catch {
    return { seen: {}, closes: 0, done: false };
  }
}

function write(state: NudgeState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function isTeacher(uid: string | undefined): boolean {
  if (!uid) return false;
  try {
    return !!JSON.parse(localStorage.getItem(`tigertest-teacher:${uid}`) ?? "null")?.teaches;
  } catch {
    return false;
  }
}

export function TeachNudge({ dashboardKey, examId, done }: { dashboardKey: string; examId: string; done: number }) {
  const { user } = useAuth();
  const { language } = useTranslation();
  const c = teachOutreach[language];
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  // The first view of a dashboard on this device only records where it stands:
  // progress that arrives as the store hydrates or Firestore loads is not a new
  // green step.
  const baselining = useRef<boolean | null>(null);

  useEffect(() => {
    if (!isTeacherLedExam(examId)) return;
    const state = read();
    if (baselining.current === null) baselining.current = state.seen[dashboardKey] === undefined;
    const seen = state.seen[dashboardKey] ?? 0;
    if (done <= seen && !baselining.current) return;
    if (done > seen || baselining.current) write({ ...state, seen: { ...state.seen, [dashboardKey]: Math.max(seen, done) } });
    if (baselining.current || state.done || getMemberships().length > 0 || isTeacher(user?.uid)) return;
    setShow(true);
    trackTeachNudge("shown", examId);
  }, [dashboardKey, examId, done, user?.uid]);

  if (!show) return null;

  const finish = () => write({ ...read(), done: true });

  const tapLink = () => {
    trackTeachNudge("link", examId);
    finish();
  };

  const close = () => {
    const state = read();
    write({ ...state, closes: state.closes + 1, done: state.done || state.closes + 1 >= MAX_CLOSES });
    setShow(false);
  };

  const copy = async () => {
    const url = `${window.location.origin}${LINK}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Older in-app browsers and blocked clipboards: copy through a selection.
      const el = document.createElement("textarea");
      el.value = url;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      const ok = document.execCommand("copy");
      el.remove();
      if (!ok) return;
    }
    setCopied(true);
    trackTeachNudge("copy", examId);
    finish();
  };

  return (
    <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-start sm:items-center gap-3 text-sm">
      <GraduationCap className="w-5 h-5 flex-shrink-0 text-brand-dark mt-0.5 sm:mt-0" aria-hidden="true" />
      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
        <p className="flex-1 min-w-0 text-gray-600 dark:text-gray-300 leading-snug">
          <span className="font-semibold text-gray-900 dark:text-gray-50">{c.title}</span>{" "}
          {c.share}{" "}
          <Link href={LINK} onClick={tapLink} className="font-semibold text-brand-dark underline-offset-2 hover:underline">
            tigertest.io/teach
          </Link>
        </p>
        <button
          type="button"
          onClick={copy}
          className="self-start sm:self-auto flex-shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-2.5 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          {copied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
          {copied ? c.copied : c.copyLink}
        </button>
      </div>
      <button
        type="button"
        onClick={close}
        aria-label={navigationCopy(language).close}
        className="flex-shrink-0 -m-1 p-1 text-gray-500 dark:text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
