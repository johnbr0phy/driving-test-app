import { getRealEstateTigerSet } from "./tigerAssets";

const COVERAGE_MASCOT_IDS = new Set(["coa", "sgm8a", "nccercore", "isaarborist", "nbefuneral", "flcam", "fltlsae", "cacire", "hkiiqe2", "ukcpc2", "auhr", "sgbcp", "ukaat3"]);

// Refresh only the exams whose role or family mascot changed.
const OPERATOR_AND_REMAP_MASCOT_IDS = new Set(["waterop", "wastewaterop", "pesticide", "ccst", "acecpt", "rhia", "series66", "cnor"]);

// Dedicated French civic and nail-care artwork replaces generic or borrowed art.
const CIVIC_NAIL_MASCOT_IDS = new Set(["frcivique", "nailtech"]);

// Dedicated clinical and electronic-records roles replace borrowed artwork.
const CLINICAL_RECORDS_MASCOT_IDS = new Set(["pance", "cehrs"]);

// Dedicated medical roles and neutral Australian firearm-safety artwork.
const MEDICAL_SAFETY_MASCOT_IDS = new Set(["cmaa", "mace", "aufirearmsnsw", "aufirearmsqld", "aufirearmsvic", "aufirearmswa", "aufatas"]);

// New role and school-admissions artwork replaces cached borrowed mascots.
const UPDATED_EXAM_MASCOT_IDS = new Set(["afoqt", "shsat", "wonderlic", "mblex", "isee", "ssat", "hspt"]);

// A new URL lets link crawlers fetch the redesigned card instead of a cached image.
export const SHARE_IMAGE_VERSION = "car-smile-3";
const NEW_MASCOT_IDS = new Set(["uklitu", "cacit", "aucit", "pmp"]);

const ROLE_MASCOT_IDS = new Set(["ffi", "police", "faapvt", "nasm", "barber", "jelec"]);

// Dedicated artwork replaces cached generic artwork for these exams only.
const AP_PH_MASCOT_IDS = new Set(["appsych", "apush", "apbio", "apworld", "aplang", "apcalcab", "aphug", "apgov", "phcse"]);

// Complete batch A sets replace borrowed artwork, ahead of the share-copy cache.
const BATCH_A_MASCOT_IDS = new Set(["cpafar", "cpareg", "nmls", "series63", "series65", "aswb", "arrt", "nce", "texesppr", "praxisplt"]);

// Batch B changes two role mascots and gives three accounting exams the CPA FAR family artwork.
const BATCH_B_MASCOT_IDS = new Set(["nhie", "nptepta", "cpaaud", "accafa", "aatl2"]);

// Batch C replaces the borrowed chef and project-management art for these two roles only.
const BATCH_C_MASCOT_IDS = new Set(["rdexam", "phr"]);

// Five EU sets replace mismatched national flags and nursing artwork for six exams.
const EU_MASCOT_IDS = new Set(["semedb", "dkindfoed", "dkmedborger", "grcitizen", "rorezid", "deheilpr"]);

// Italian language artwork replaces the incorrect US civics flag.
const ITALIAN_MASCOT_IDS = new Set(["itcils", "itceli", "ita2", "itcilsb2"]);

// Dedicated MCAT, LSAT and IELTS artwork replaces the borrowed mascots.
const ADMISSIONS_MASCOT_IDS = new Set(["mcat", "lsat", "ieltsread"]);

// Exams that got their own short share copy (Oct 31) instead of the long catalog blurb.
const SHARE_COPY_IDS = new Set(["aufatas", "nscacpt", "masterelec", "emr", "cism", "crisc", "cnor", "danbice", "dp900", "projectplus", "danbrhs", "aemt", "serverplus", "faacax", "faaifr", "crat", "cfp", "cssyb", "eppp", "ccnpencor", "jncia", "pl900", "ai901", "awsaif", "awsdva", "snowpro", "ccst", "cobit", "kcet", "nzboat", "pentestplus", "sc200", "az104", "techplus", "dataplus", "cloudplus", "safe", "sc900", "ea1", "cpabar", "cehrs", "cpcta", "excpt", "acls", "pals", "cct", "pance", "cpatcp", "fortinse", "aufirearmswa", "hspacis", "mace", "ncma", "aufirearmsvic", "cmaa", "cbspd", "ascpmlt", "istqb", "ascpht", "aufirearmsnsw", "nzham", "hamextra", "cadc", "nzdrone", "crfsc", "ascppbt", "rpt", "hspachl", "hspacer", "bcaba", "bcba", "qabaabat", "aufirearmsqld", "nziqn", "staarbio", "tabe", "shsat", "naplex", "cogat", "wassceeng", "mcat", "dat", "ukgas", "ukbregs", "ukrbi", "ukplumb", "ukg3", "ccaf", "ukwater", "phnat", "bemoto", "bevracht", "betoelating", "befsmavz", "grmoto", "grcitizen", "grsecurity", "grinsure", "iesafepass", "iespsv", "ieqfa", "iepsa", "nzmoto", "nzheavy", "nzsfe", "sgrtt", "sgm5", "sgvl", "sgsnb", "jelec", "sie", "series7", "pcoc", "ffi", "police", "nasm", "rbt", "cpc", "cca", "rhit", "rhia", "cpafar", "cpareg", "nmls", "series63", "series65", "aswb", "arrt", "nce", "texesppr", "praxisplt", "iedtt", "cask", "cans", "ukseru", "nzroad", "netplus", "cysa", "gcdl", "gcppca", "gcppde", "phlto", "zak53", "sgbtt", "aerta", "ngfrsc", "kentsa", "mykpp", "hkdrive", "rrbgroupd", "sscgd", "sscchsl", "sscmts", "uppolice", "ibpsclerk", "jnvst", "jambeng", "appsych", "pkdrive", "sbipo", "sbiclerk", "ibpsrrb", "delhipolice", "biharpolice", "rajpolice", "mppolice", "apush", "apbio", "phcse", "upscse", "ssccpo", "rrbalp", "rpfconst", "nda", "agniveer", "agniveervayu", "apworld", "aplang", "phlet", "jeemain", "neet", "mhtcet", "cuet", "reet", "uptet", "ugcnet", "aissee", "aphug", "apcalcab", "jambmath", "wasscemath", "jambbio", "jambchem", "jambphys", "apgov", "ngpolice", "cdcfib", "ngarmy", "ngcustoms", "trcnpqe", "esdgt", "ptimt", "ptmoto", "bedriving", "dkteori", "setrafik", "fitheory", "grdriving", "rodrpciv", "hukresz", "mttheory", "mtmoto", "cma", "rma", "nhie", "txadjuster", "sfadmin", "cfal1", "cpaaud", "accafa", "aatl2", "nbdhe", "nptepta", "aswbclin", "phr", "cisa", "fortigate", "cssgb", "ccs", "rdexam", "praxis5001", "fladjuster", "llqp", "cemap", "ukcemap2", "zak53c3", "sgftt", "sgres", "hkiiqe1", "hklesfi1", "nzfirearms", "nzlcq", "aesira", "mypce", "kenck", "iedttcv", "phnle", "phmedtech", "phpharm", "phmidwife", "phpsychom", "phnapolcom", "afpsat", "phcle", "phinsurance", "phrebroker", "ppsc", "punjabpolice", "pakarmy", "pkpaf", "pknle", "pkpnmc", "zak53moto", "zare5", "zasaps", "zapsira", "sehp", "dkmoto", "dkjagt", "fimoto", "fitruck", "fihygiene", "fihunt", "hukreszmoto", "hugki", "huelsoseg", "hubizt", "rocpi", "rotaxi", "roadmed", "rorezid", "jkssbja", "hiset", "wonderlic", "ccat", "iehcap", "ukdsc1", "hknurse", "bcrealestate", "aerera", "cacore", "nzsecurity", "ncpt", "smartserve", "cahunteron", "prince2", "inbde", "cabcguard", "caairbrake", "ceh", "isc2cc"]);

const REMAINING_MASCOT_IDS = new Set(["capm", "psm", "itil", "cissp", "rbt", "cpc", "pcoc", "ukseru", "ibpspo", "ctet", "praxis", "gre", "gmat", "sie", "series7", "ssccgl", "rrbntpc"]);

// The homepage cards were redrawn like the search homepage, and /tests and /teach got their own (Nov 2026).
const HUB_IDS = new Set(["home", "tests", "teach", "uk", "ca", "au", "in", "ie", "nz", "ph", "my", "sg", "hk", "ae", "za", "ng", "pk", "ke", "es", "pt", "ro", "se", "gr", "dk", "hu", "be", "fi", "mt", "de", "ch", "sa", "no", "pl", "nl", "at", "br"]);

export function shareImageUrl(id: string, language = "en"): string {
  const query = new URLSearchParams({
    v: CIVIC_NAIL_MASCOT_IDS.has(id) ? "civic-nail-mascots-1" : CLINICAL_RECORDS_MASCOT_IDS.has(id) ? "clinical-records-mascots-1" : MEDICAL_SAFETY_MASCOT_IDS.has(id) ? "medical-safety-mascots-1" : UPDATED_EXAM_MASCOT_IDS.has(id) ? "new-exam-mascots-1" : ITALIAN_MASCOT_IDS.has(id) ? "italian-mascots-1" : ADMISSIONS_MASCOT_IDS.has(id) ? "admissions-mascots-1" : id === "ukgas" ? "gas-engineer-1" : EU_MASCOT_IDS.has(id) ? "eu-mascots-1" : BATCH_C_MASCOT_IDS.has(id) ? "batch-c-mascots-1" : BATCH_B_MASCOT_IDS.has(id) ? "batch-b-mascots-1" : BATCH_A_MASCOT_IDS.has(id) ? "batch-a-mascots-1" : AP_PH_MASCOT_IDS.has(id) ? "ap-ph-mascots-1" : HUB_IDS.has(id) ? "search-home-1" : SHARE_COPY_IDS.has(id) ? "share-copy-1" : REMAINING_MASCOT_IDS.has(id) ? "remaining-mascots-1" : ROLE_MASCOT_IDS.has(id) ? "role-mascots-1" : NEW_MASCOT_IDS.has(id) ? "citizenship-pmp-1" : SHARE_IMAGE_VERSION,
  });
  // Refresh the dedicated skincare mascot without changing other share cards.
  if (id === "esthetician") query.set("v", "esthetics-mascot-1");
  if (id === "ccht") query.set("v", "dialysis-mascot-1");
  if (id === "otr" || id === "cota") query.set("v", "occupational-therapy-mascot-1");
  if (getRealEstateTigerSet(id)) query.set("v", "realestate-lean-1");
  if (OPERATOR_AND_REMAP_MASCOT_IDS.has(id)) query.set("v", "operator-and-remap-mascots-1");
  if (COVERAGE_MASCOT_IDS.has(id)) query.set("v", "catalog-mascot-coverage-1");
  if (language !== "en") query.set("lang", language);
  return `/og/${encodeURIComponent(id)}?${query.toString()}`;
}


