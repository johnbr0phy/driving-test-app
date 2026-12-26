// The one line in the progress banner at the top of every dashboard (DMV, v1,
// v2 and quizzes; components/dashboard/ProgressBanner.tsx). The bar under it
// draws one segment per step, so the line never repeats "3 of 10": it says
// that finished steps turn green, how many are left, and well done.
// {done}, {left} and {total} are step counts. {left} is always 2 or more,
// because the last step has its own line.

import type { TestLanguage } from "@/i18n";
import type { TigerExpression } from "@/lib/tigerAssets";

export type HeroStage = "start" | "first" | "going" | "half" | "last" | "done";

type Lines = Record<HeroStage, string>;

export const heroWelcome: Record<TestLanguage, string> = {
  en: "Welcome!", es: "¡Te damos la bienvenida!", vi: "Chào mừng bạn!", ko: "환영합니다!",
  zh: "欢迎！", ja: "ようこそ！", de: "Willkommen!", fr: "Bienvenue !", it: "Benvenuto!",
  pl: "Witaj!", nl: "Welkom!", pt: "Boas-vindas!", sv: "Välkommen!", da: "Velkommen!",
  nb: "Velkommen!", fi: "Tervetuloa!", hu: "Üdvözlünk!", ro: "Bine ai venit!",
  el: "Καλώς ήρθες!", ru: "Добро пожаловать!", ar: "أهلًا بك!", bn: "স্বাগতম!",
};

const LINES: Record<TestLanguage, Lines> = {
  en: { start: "Turn all {total} steps green", first: "First one's green! {left} to go", going: "{done} green, {left} to go", half: "Halfway there! {left} to go", last: "Just one to go!", done: "All {total} green! Nice work." },
  es: { start: "Pon en verde los {total} pasos", first: "¡El primero ya está en verde! Faltan {left}", going: "{done} en verde, faltan {left}", half: "¡Vas por la mitad! Faltan {left}", last: "¡Solo falta uno!", done: "¡Los {total} en verde! Buen trabajo." },
  vi: { start: "Chuyển cả {total} bước sang màu xanh lá", first: "Bước đầu đã xanh! Còn {left} bước", going: "{done} bước đã xanh, còn {left}", half: "Đã được một nửa! Còn {left} bước", last: "Chỉ còn một bước!", done: "Cả {total} bước đã xanh! Làm tốt lắm." },
  ko: { start: "{total}단계를 모두 초록색으로 바꿔 보세요", first: "첫 단계가 초록색이 됐어요! {left}개 남았어요", going: "{done}개 초록색, {left}개 남았어요", half: "절반 왔어요! {left}개 남았어요", last: "하나만 더 하면 돼요!", done: "{total}단계 모두 초록색! 잘했어요." },
  zh: { start: "把全部 {total} 个步骤变成绿色", first: "第一个变绿了！还剩 {left} 个", going: "已变绿 {done} 个，还剩 {left} 个", half: "已经完成一半！还剩 {left} 个", last: "只剩最后一个！", done: "{total} 个全部变绿！做得好。" },
  ja: { start: "全{total}ステップを緑色にしよう", first: "最初のステップが緑色に！残り{left}ステップ", going: "{done}ステップが緑色、残り{left}", half: "半分まで来ました！残り{left}ステップ", last: "あと1ステップ！", done: "全{total}ステップが緑色に！お疲れさまでした。" },
  de: { start: "Mach alle {total} Schritte grün", first: "Der erste ist grün! Noch {left}", going: "{done} grün, noch {left}", half: "Halbzeit! Noch {left}", last: "Nur noch einer!", done: "Alle {total} grün! Gut gemacht." },
  fr: { start: "Faites passer les {total} étapes au vert", first: "La première est verte\u00a0! Encore {left}", going: "{done} au vert, encore {left}", half: "À mi-chemin\u00a0! Encore {left}", last: "Plus qu'une\u00a0!", done: "Les {total} sont au vert\u00a0! Beau travail." },
  it: { start: "Fai diventare verdi tutti i {total} passaggi", first: "Il primo è verde! Ne mancano {left}", going: "{done} verdi, ne mancano {left}", half: "Sei a metà strada! Ne mancano {left}", last: "Ne manca solo uno!", done: "Tutti e {total} verdi! Ottimo lavoro." },
  pl: { start: "Zazieleń wszystkie kroki: {total}", first: "Pierwszy już zielony! Jeszcze {left}", going: "Zielone: {done}, jeszcze {left}", half: "Połowa za tobą! Jeszcze {left}", last: "Został tylko jeden!", done: "Wszystkie zielone ({total})! Dobra robota." },
  nl: { start: "Maak alle {total} stappen groen", first: "De eerste is groen! Nog {left}", going: "{done} groen, nog {left}", half: "Halverwege! Nog {left}", last: "Nog maar één!", done: "Alle {total} groen! Goed gedaan." },
  pt: { start: "Ponha os {total} passos a verde", first: "O primeiro já está verde! Faltam {left}", going: "{done} a verde, faltam {left}", half: "Já vai a meio! Faltam {left}", last: "Só falta um!", done: "Os {total} a verde! Bom trabalho." },
  sv: { start: "Gör alla {total} steg gröna", first: "Första steget är grönt! {left} kvar", going: "{done} gröna, {left} kvar", half: "Halvvägs! {left} kvar", last: "Bara ett kvar!", done: "Alla {total} är gröna! Bra jobbat." },
  da: { start: "Gør alle {total} trin grønne", first: "Det første er grønt! {left} tilbage", going: "{done} grønne, {left} tilbage", half: "Halvvejs! {left} tilbage", last: "Kun ét tilbage!", done: "Alle {total} er grønne! Godt klaret." },
  nb: { start: "Gjør alle {total} trinn grønne", first: "Det første er grønt! {left} igjen", going: "{done} grønne, {left} igjen", half: "Halvveis! {left} igjen", last: "Bare ett igjen!", done: "Alle {total} er grønne! Bra jobbet." },
  fi: { start: "Muuta kaikki {total} vaihetta vihreiksi", first: "Ensimmäinen on vihreä! {left} jäljellä", going: "{done} vihreää, {left} jäljellä", half: "Puolivälissä! {left} jäljellä", last: "Enää yksi jäljellä!", done: "Kaikki {total} vihreinä! Hienoa työtä." },
  hu: { start: "Tedd zölddé mind a {total} lépést", first: "Az első már zöld! Még {left} van hátra", going: "{done} zöld, még {left} van hátra", half: "Félúton vagy! Még {left} van hátra", last: "Már csak egy van hátra!", done: "Mind a {total} zöld! Szép munka." },
  ro: { start: "Fă verzi toți pașii ({total})", first: "Primul e verde! Mai ai {left}", going: "{done} verzi, mai ai {left}", half: "Ești la jumătate! Mai ai {left}", last: "Mai ai doar unul!", done: "Toți cei {total} sunt verzi! Bravo." },
  el: { start: "Κάνε πράσινα και τα {total} βήματα", first: "Το πρώτο έγινε πράσινο! Μένουν {left}", going: "{done} πράσινα, μένουν {left}", half: "Στα μισά! Μένουν {left}", last: "Μένει μόνο ένα!", done: "Και τα {total} πράσινα! Μπράβο." },
  ru: { start: "Сделайте все этапы зелёными ({total})", first: "Первый этап зелёный! Осталось: {left}", going: "Зелёных: {done}, осталось: {left}", half: "Половина позади! Осталось: {left}", last: "Остался всего один!", done: "Все зелёные ({total})! Отличная работа." },
  ar: { start: "أكمل الخطوات كلها ({total})", first: "أكملت الخطوة الأولى! تبقى {left}", going: "أكملت {done} وتبقى {left}", half: "وصلت إلى المنتصف! تبقى {left}", last: "بقيت خطوة واحدة!", done: "أحسنت! أكملت الخطوات كلها ({total})" },
  bn: { start: "{total}টি ধাপই সবুজ করুন", first: "প্রথম ধাপ সবুজ! আর {left}টি বাকি", going: "{done}টি সবুজ, আর {left}টি বাকি", half: "অর্ধেক শেষ! আর {left}টি বাকি", last: "আর মাত্র একটি বাকি!", done: "{total}টিই সবুজ! দারুণ কাজ।" },
};

const ptBR: Lines = { start: "Deixe as {total} etapas verdes", first: "A primeira já está verde! Faltam {left}", going: "{done} verdes, faltam {left}", half: "Metade concluída! Faltam {left}", last: "Só falta uma!", done: "As {total} estão verdes! Bom trabalho." };

export function heroStage(done: number, total: number): HeroStage {
  if (done <= 0) return "start";
  if (done >= total) return "done";
  if (done === total - 1) return "last";
  // The one step that reaches the middle, also when the total is odd.
  if (done === Math.ceil(total / 2)) return "half";
  return done === 1 ? "first" : "going";
}

export function heroLine(done: number, total: number, lang: TestLanguage = "en", locale?: string): string {
  const lines = lang === "pt" && locale === "pt-BR" ? ptBR : LINES[lang] ?? LINES.en;
  return lines[heroStage(done, total)]
    .replace("{done}", String(done))
    .replace("{left}", String(total - done))
    .replace("{total}", String(total));
}

/** The banner's tiger only gets happier: a calm smile, a grin from the first
 *  green step, confetti from three quarters, the crown at the end. */
export function heroTiger(done: number, total: number): TigerExpression {
  if (done <= 0) return 4;
  if (done >= total) return 1;
  return done / total >= 0.75 ? 2 : 3;
}
