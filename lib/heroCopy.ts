// The one line in the progress banner at the top of every dashboard (DMV, v1,
// v2 and quizzes; components/dashboard/ProgressBanner.tsx). The bar under it
// draws one segment per step, so the line never repeats "3 of 10": it says
// that finished steps turn green, how many are left, and well done.
// {done}, {left} and {total} are step counts. {left} is always 2 or more,
// because the last step has its own line. Always name the unit ("9 steps to go"):
// a bare number reads as questions.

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
  en: { start: "Turn all {total} steps green", first: "First one's green! {left} steps to go", going: "{done} green, {left} steps to go", half: "Halfway there! {left} steps to go", last: "Just one step to go!", done: "All {total} green! Nice work." },
  es: { start: "Pon en verde los {total} pasos", first: "¡El primero ya está en verde! Faltan {left} pasos", going: "{done} en verde, faltan {left} pasos", half: "¡Vas por la mitad! Faltan {left} pasos", last: "¡Solo falta un paso!", done: "¡Los {total} en verde! Buen trabajo." },
  vi: { start: "Chuyển cả {total} bước sang màu xanh lá", first: "Bước đầu đã xanh! Còn {left} bước", going: "{done} bước đã xanh, còn {left} bước", half: "Đã được một nửa! Còn {left} bước", last: "Chỉ còn một bước!", done: "Cả {total} bước đã xanh! Làm tốt lắm." },
  ko: { start: "{total}단계를 모두 초록색으로 바꿔 보세요", first: "첫 단계가 초록색이 됐어요! {left}단계 남았어요", going: "{done}단계 초록색, {left}단계 남았어요", half: "절반 왔어요! {left}단계 남았어요", last: "한 단계만 더 하면 돼요!", done: "{total}단계 모두 초록색! 잘했어요." },
  zh: { start: "把全部 {total} 个步骤变成绿色", first: "第一个变绿了！还剩 {left} 个步骤", going: "已变绿 {done} 个，还剩 {left} 个步骤", half: "已经完成一半！还剩 {left} 个步骤", last: "只剩最后一个步骤！", done: "{total} 个全部变绿！做得好。" },
  ja: { start: "全{total}ステップを緑色にしよう", first: "最初のステップが緑色に！残り{left}ステップ", going: "{done}ステップが緑色、残り{left}ステップ", half: "半分まで来ました！残り{left}ステップ", last: "あと1ステップ！", done: "全{total}ステップが緑色に！お疲れさまでした。" },
  de: { start: "Mach alle {total} Schritte grün", first: "Der erste ist grün! Noch {left} Schritte", going: "{done} grün, noch {left} Schritte", half: "Halbzeit! Noch {left} Schritte", last: "Nur noch ein Schritt!", done: "Alle {total} grün! Gut gemacht." },
  fr: { start: "Faites passer les {total} étapes au vert", first: "La première est verte\u00a0! Encore {left} étapes", going: "{done} au vert, encore {left} étapes", half: "À mi-chemin\u00a0! Encore {left} étapes", last: "Plus qu'une étape\u00a0!", done: "Les {total} sont au vert\u00a0! Beau travail." },
  it: { start: "Fai diventare verdi tutti i {total} passaggi", first: "Il primo è verde! Mancano {left} passaggi", going: "{done} verdi, mancano {left} passaggi", half: "Sei a metà strada! Mancano {left} passaggi", last: "Manca solo un passaggio!", done: "Tutti e {total} verdi! Ottimo lavoro." },
  pl: { start: "Zazieleń wszystkie kroki: {total}", first: "Pierwszy już zielony! Jeszcze kroków: {left}", going: "Zielone: {done}, jeszcze kroków: {left}", half: "Połowa za tobą! Jeszcze kroków: {left}", last: "Został tylko jeden krok!", done: "Wszystkie zielone ({total})! Dobra robota." },
  nl: { start: "Maak alle {total} stappen groen", first: "De eerste is groen! Nog {left} stappen", going: "{done} groen, nog {left} stappen", half: "Halverwege! Nog {left} stappen", last: "Nog maar één stap!", done: "Alle {total} groen! Goed gedaan." },
  pt: { start: "Ponha os {total} passos a verde", first: "O primeiro já está verde! Faltam {left} passos", going: "{done} a verde, faltam {left} passos", half: "Já vai a meio! Faltam {left} passos", last: "Só falta um passo!", done: "Os {total} a verde! Bom trabalho." },
  sv: { start: "Gör alla {total} steg gröna", first: "Första steget är grönt! {left} steg kvar", going: "{done} gröna, {left} steg kvar", half: "Halvvägs! {left} steg kvar", last: "Bara ett steg kvar!", done: "Alla {total} är gröna! Bra jobbat." },
  da: { start: "Gør alle {total} trin grønne", first: "Det første er grønt! {left} trin tilbage", going: "{done} grønne, {left} trin tilbage", half: "Halvvejs! {left} trin tilbage", last: "Kun ét trin tilbage!", done: "Alle {total} er grønne! Godt klaret." },
  nb: { start: "Gjør alle {total} trinn grønne", first: "Det første er grønt! {left} trinn igjen", going: "{done} grønne, {left} trinn igjen", half: "Halvveis! {left} trinn igjen", last: "Bare ett trinn igjen!", done: "Alle {total} er grønne! Bra jobbet." },
  fi: { start: "Muuta kaikki {total} vaihetta vihreiksi", first: "Ensimmäinen on vihreä! {left} vaihetta jäljellä", going: "{done} vihreää, {left} vaihetta jäljellä", half: "Puolivälissä! {left} vaihetta jäljellä", last: "Enää yksi vaihe jäljellä!", done: "Kaikki {total} vihreinä! Hienoa työtä." },
  hu: { start: "Tedd zölddé mind a {total} lépést", first: "Az első már zöld! Még {left} lépés van hátra", going: "{done} zöld, még {left} lépés van hátra", half: "Félúton vagy! Még {left} lépés van hátra", last: "Már csak egy lépés van hátra!", done: "Mind a {total} zöld! Szép munka." },
  ro: { start: "Fă verzi toți pașii ({total})", first: "Primul e verde! Pași rămași: {left}", going: "{done} verzi, pași rămași: {left}", half: "Ești la jumătate! Pași rămași: {left}", last: "Mai ai doar un pas!", done: "Toți cei {total} sunt verzi! Bravo." },
  el: { start: "Κάνε πράσινα και τα {total} βήματα", first: "Το πρώτο έγινε πράσινο! Μένουν {left} βήματα", going: "{done} πράσινα, μένουν {left} βήματα", half: "Στα μισά! Μένουν {left} βήματα", last: "Μένει μόνο ένα βήμα!", done: "Και τα {total} πράσινα! Μπράβο." },
  ru: { start: "Сделайте все этапы зелёными ({total})", first: "Первый этап зелёный! Осталось этапов: {left}", going: "Зелёных: {done}, осталось этапов: {left}", half: "Половина позади! Осталось этапов: {left}", last: "Остался всего один этап!", done: "Все зелёные ({total})! Отличная работа." },
  ar: { start: "أكمل الخطوات كلها ({total})", first: "أكملت الخطوة الأولى! الخطوات المتبقية: {left}", going: "أكملت {done}، والخطوات المتبقية: {left}", half: "وصلت إلى المنتصف! الخطوات المتبقية: {left}", last: "بقيت خطوة واحدة!", done: "أحسنت! أكملت الخطوات كلها ({total})" },
  bn: { start: "{total}টি ধাপই সবুজ করুন", first: "প্রথম ধাপ সবুজ! আর {left}টি ধাপ বাকি", going: "{done}টি সবুজ, আর {left}টি ধাপ বাকি", half: "অর্ধেক শেষ! আর {left}টি ধাপ বাকি", last: "আর মাত্র একটি ধাপ বাকি!", done: "{total}টিই সবুজ! দারুণ কাজ।" },
};

const ptBR: Lines = { start: "Deixe as {total} etapas verdes", first: "A primeira já está verde! Faltam {left} etapas", going: "{done} verdes, faltam {left} etapas", half: "Metade concluída! Faltam {left} etapas", last: "Só falta uma etapa!", done: "As {total} estão verdes! Bom trabalho." };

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
