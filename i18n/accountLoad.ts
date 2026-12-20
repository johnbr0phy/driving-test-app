import type { Language } from "@/i18n";

// The load notice is mounted across the site, independently of the login forms.
export const accountLoadCopy: Record<Language, { error: string; paused: string }> = {
  en: { error: "We couldn't load your saved progress. Please try again.", paused: "Saving to your account is paused." },
  es: { error: "No se pudo cargar tu progreso guardado. Vuelve a intentarlo.", paused: "Se ha pausado el guardado en tu cuenta." },
  vi: { error: "Không thể tải tiến độ đã lưu. Vui lòng thử lại.", paused: "Việc lưu vào tài khoản của bạn đang tạm dừng." },
  ko: { error: "저장한 진도를 불러올 수 없습니다. 다시 시도하세요.", paused: "계정에 저장하는 기능이 일시 중지되었습니다." },
  zh: { error: "无法加载已保存的进度，请重试。", paused: "已暂停将进度保存到你的账号。" },
  de: { error: "Dein gespeicherter Fortschritt konnte nicht geladen werden. Versuche es erneut.", paused: "Das Speichern in deinem Konto ist unterbrochen." },
  fr: { error: "Impossible de charger votre progression enregistrée. Réessayez.", paused: "L'enregistrement dans votre compte est suspendu." },
  it: { error: "Impossibile caricare i progressi salvati. Riprova.", paused: "Il salvataggio sul tuo account è in pausa." },
  pl: { error: "Nie udało się wczytać zapisanych postępów. Spróbuj ponownie.", paused: "Zapisywanie na koncie zostało wstrzymane." },
  nl: { error: "Je opgeslagen voortgang kon niet worden geladen. Probeer het opnieuw.", paused: "Het opslaan in je account is gepauzeerd." },
  pt: { error: "Não foi possível carregar o progresso guardado. Tente novamente.", paused: "A gravação na sua conta está em pausa." },
  sv: { error: "Det gick inte att läsa in dina sparade framsteg. Försök igen.", paused: "Sparandet till ditt konto är pausat." },
  da: { error: "Dine gemte fremskridt kunne ikke indlæses. Prøv igen.", paused: "Lagring på din konto er sat på pause." },
  ja: { error: "保存した進捗を読み込めませんでした。もう一度お試しください。", paused: "アカウントへの保存は一時停止中です。" },
  nb: { error: "Kunne ikke laste inn den lagrede fremgangen din. Prøv igjen.", paused: "Lagring på kontoen din er satt på pause." },
  fi: { error: "Tallennettua edistymistä ei voitu ladata. Yritä uudelleen.", paused: "Tallennus tilillesi on keskeytetty." },
  hu: { error: "Nem sikerült betölteni a mentett haladásodat. Próbáld újra.", paused: "A fiókodba való mentés szünetel." },
  ro: { error: "Nu s-a putut încărca progresul salvat. Încearcă din nou.", paused: "Salvarea în cont este suspendată." },
  el: { error: "Η φόρτωση της αποθηκευμένης προόδου απέτυχε. Δοκίμασε ξανά.", paused: "Η αποθήκευση στον λογαριασμό σου έχει διακοπεί προσωρινά." },
};
