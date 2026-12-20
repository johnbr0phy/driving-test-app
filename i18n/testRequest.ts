import type { Language } from "@/i18n";
import { TEST_REQUEST_PICKS } from "@/lib/test-requests";

// Stable ids are sent to the API, only their descriptions are translated.
function categories(driving: string, healthcare: string, nursing: string, it: string, trades: string,
  finance: string, safety: string, school: string, other: string) {
  return { driving, healthcare, nursing, it, trades, finance, safety, school, other };
}

const picks: Record<Language, Record<string, string>> = {
  en: Object.fromEntries(TEST_REQUEST_PICKS.map(p => [p.id, p.label])),
  es: categories("Permisos de conducir", "Certificaciones sanitarias", "Enfermería y NCLEX", "Certificaciones de informática", "Licencias profesionales", "Inmobiliaria y finanzas", "Seguridad pública", "Escuela y universidad", "Otra categoría"),
  vi: categories("Thi bằng lái xe", "Chứng chỉ y tế", "Điều dưỡng và NCLEX", "Chứng chỉ CNTT", "Giấy phép hành nghề", "Bất động sản và tài chính", "An toàn công cộng", "Phổ thông và đại học", "Khác"),
  ko: categories("운전면허", "보건 의료 자격증", "간호학 및 NCLEX", "IT 자격증", "기술 자격증", "부동산 및 금융", "공공 안전", "학교 및 대학", "기타"),
  zh: categories("驾驶考试", "医疗资格认证", "护理和 NCLEX", "IT 认证", "职业资格", "房地产与金融", "公共安全", "中小学和大学", "其他"),
  de: categories("Führerschein", "Gesundheitsberufe", "Pflege und NCLEX", "IT-Zertifikate", "Berufszulassungen", "Immobilien und Finanzen", "Öffentliche Sicherheit", "Schule und Studium", "Sonstiges"),
  fr: categories("Permis de conduire", "Certifications de santé", "Soins infirmiers et NCLEX", "Certifications informatiques", "Permis professionnels", "Immobilier et finance", "Sécurité publique", "École et université", "Autre"),
  it: categories("Patenti di guida", "Certificazioni sanitarie", "Infermieristica e NCLEX", "Certificazioni informatiche", "Abilitazioni professionali", "Immobiliare e finanza", "Sicurezza pubblica", "Scuola e università", "Altro"),
  pl: categories("Prawo jazdy", "Zawody medyczne", "Pielęgniarstwo i NCLEX", "Certyfikaty IT", "Uprawnienia zawodowe", "Nieruchomości i finanse", "Bezpieczeństwo publiczne", "Szkoła i studia", "Inne"),
  nl: categories("Rijexamens", "Certificaten in de zorg", "Verpleegkunde en NCLEX", "IT-certificaten", "Beroepsvergunningen", "Vastgoed en financiën", "Openbare veiligheid", "School en studie", "Anders"),
  pt: categories("Exames de condução", "Certificações de saúde", "Enfermagem e NCLEX", "Certificações de informática", "Licenças profissionais", "Imobiliário e finanças", "Segurança pública", "Escola e universidade", "Outra categoria"),
  sv: categories("Körkort", "Vårdutbildningar", "Sjuksköterska och NCLEX", "IT-certifieringar", "Yrkeslicenser", "Fastigheter och ekonomi", "Samhällssäkerhet", "Skola och högskola", "Annat"),
  da: categories("Køreprøver", "Sundhedsfaglige prøver", "Sygepleje og NCLEX", "IT-certificeringer", "Erhvervslicenser", "Ejendom og finans", "Offentlig sikkerhed", "Skole og universitet", "Andet"),
  ja: categories("運転免許", "医療資格", "看護・NCLEX", "IT資格", "技能資格", "不動産・金融", "公共安全", "学校・大学", "その他"),
  nb: categories("Førerkort", "Helsefag", "Sykepleie og NCLEX", "IT-sertifiseringer", "Yrkeslisenser", "Eiendom og finans", "Samfunnssikkerhet", "Skole og høyere utdanning", "Annet"),
  fi: categories("Ajokortit", "Terveydenhuolto", "Hoitotyö ja NCLEX", "IT-sertifikaatit", "Ammattiluvat", "Kiinteistöt ja rahoitus", "Yleinen turvallisuus", "Koulu ja korkeakoulu", "Muu"),
  hu: categories("Közlekedési vizsgák", "Egészségügyi képesítések", "Ápolóképzés és NCLEX", "Informatikai képesítések", "Szakmai engedélyek", "Ingatlan és pénzügy", "Közbiztonság", "Iskola és felsőoktatás", "Egyéb"),
  ro: categories("Permise de conducere", "Certificări medicale", "Asistență medicală și NCLEX", "Certificări IT", "Autorizații profesionale", "Imobiliare și finanțe", "Siguranță publică", "Școală și facultate", "Altceva"),
  el: categories("Δίπλωμα οδήγησης", "Πιστοποιήσεις υγείας", "Νοσηλευτική και NCLEX", "Πιστοποιήσεις πληροφορικής", "Επαγγελματικές άδειες", "Ακίνητα και οικονομικά", "Δημόσια ασφάλεια", "Σχολείο και πανεπιστήμιο", "Άλλο"),
};

export function testRequestLabels(lang: Language) { return picks[lang]; }

function form(title: string, category: string, exam: string, detail: string, send: string, sending: string,
  saved: string, note: string, error: string, browse: string) {
  return { title, category, exam, detail, send, sending, saved, note, error, browse };
}

export const testRequest: Record<Language, ReturnType<typeof form>> = {
  en: form("What test should we build next?", "Category", "Which test?", "The state, the exam name, when you're taking it. Anything helps.", "Send to John", "Sending...", "Got it. Thank you.", "I read every one of these, and the tests people ask for are the ones that get built.", "That didn't go through. Please try again.", "See the tests we have today"),
  es: form("¿Qué examen deberíamos añadir?", "Categoría", "¿Qué examen en concreto?", "Indica el nombre del examen, el lugar y la fecha.", "Enviar a John", "Enviando...", "Gracias por tu sugerencia.", "Leo todas las sugerencias y las uso para elegir los próximos exámenes.", "No se pudo enviar. Inténtalo de nuevo.", "Ver todos los exámenes"),
  vi: form("Bạn muốn thêm bài thi nào?", "Danh mục", "Tên bài thi cụ thể là gì?", "Hãy cho biết tên bài thi, địa điểm và ngày thi.", "Gửi cho John", "Đang gửi...", "Cảm ơn bạn đã góp ý.", "Tôi đọc mọi đề xuất để chọn bài thi tiếp theo.", "Không gửi được. Vui lòng thử lại.", "Xem tất cả bài thi"),
  ko: form("어떤 시험을 추가할까요?", "분류", "정확한 시험 이름은 무엇인가요?", "시험 이름, 지역, 응시 날짜를 알려 주세요.", "John에게 보내기", "보내는 중...", "의견 감사합니다.", "모든 제안을 읽고 다음에 추가할 시험을 정합니다.", "전송하지 못했습니다. 다시 시도해 주세요.", "모든 시험 보기"),
  zh: form("你希望我们添加哪项考试？", "类别", "具体是哪项考试？", "请填写考试名称、地区和考试日期。", "发送给 John", "正在发送...", "谢谢你的建议。", "我会阅读每条建议，据此决定接下来添加哪些考试。", "发送失败，请重试。", "查看所有考试"),
  de: form("Welche Prüfung sollen wir als Nächstes hinzufügen?", "Kategorie", "Um welche Prüfung geht es genau?", "Nenne uns den Prüfungsnamen, den Ort und das Datum.", "An John senden", "Wird gesendet...", "Danke für deinen Vorschlag.", "Ich lese alle Vorschläge und entscheide danach, welche Prüfungen als Nächstes kommen.", "Senden fehlgeschlagen. Versuche es erneut.", "Alle Prüfungen ansehen"),
  fr: form("Quel examen devrions-nous ajouter ?", "Catégorie", "Quel examen précisément ?", "Indiquez le nom, le lieu et la date de l’examen.", "Envoyer à John", "Envoi en cours...", "Merci pour votre suggestion.", "Je lis toutes les suggestions pour choisir les prochains examens.", "Échec de l’envoi. Réessayez.", "Voir tous les examens"),
  it: form("Quale esame dovremmo aggiungere?", "Categoria", "Quale esame di preciso?", "Indica il nome, il luogo e la data dell'esame.", "Invia a John", "Invio in corso...", "Grazie per il suggerimento.", "Leggo tutte le proposte per scegliere i prossimi esami.", "Invio non riuscito. Riprova.", "Vedi tutti gli esami"),
  pl: form("Jaki egzamin mamy dodać?", "Kategoria", "O jaki dokładnie egzamin chodzi?", "Podaj nazwę, miejsce i datę egzaminu.", "Wyślij do Johna", "Wysyłanie...", "Dziękuję za propozycję.", "Czytam wszystkie propozycje i na ich podstawie wybieram kolejne egzaminy.", "Nie udało się wysłać. Spróbuj ponownie.", "Zobacz wszystkie egzaminy"),
  nl: form("Welk examen moeten we toevoegen?", "Categorie", "Om welk examen gaat het precies?", "Vermeld de naam, plaats en datum van het examen.", "Naar John sturen", "Verzenden...", "Dank je voor je voorstel.", "Ik lees alle voorstellen en kies op basis daarvan de volgende examens.", "Verzenden mislukt. Probeer het opnieuw.", "Alle examens bekijken"),
  pt: form("Que exame devemos adicionar?", "Categoria", "Qual é o exame em concreto?", "Indique o nome, o local e a data do exame.", "Enviar ao John", "A enviar...", "Obrigado pela sugestão.", "Leio todas as sugestões para escolher os próximos exames.", "Não foi possível enviar. Tente novamente.", "Ver todos os exames"),
  sv: form("Vilket prov ska vi lägga till?", "Kategori", "Vilket prov gäller det?", "Ange provets namn, ort och datum.", "Skicka till John", "Skickar...", "Tack för ditt förslag.", "Jag läser alla förslag för att välja nästa prov.", "Det gick inte att skicka. Försök igen.", "Se alla prov"),
  da: form("Hvilken prøve skal vi tilføje?", "Kategori", "Hvilken prøve drejer det sig om?", "Skriv prøvens navn, sted og dato.", "Send til John", "Sender...", "Tak for dit forslag.", "Jeg læser alle forslag, når jeg vælger de næste prøver.", "Kunne ikke sende. Prøv igen.", "Se alle prøver"),
  ja: form("次に追加してほしい試験は何ですか？", "カテゴリー", "具体的な試験名を教えてください", "試験名、受験地、受験予定日をご記入ください。", "John に送信", "送信中...", "ご提案ありがとうございます。", "すべてのご提案を読み、次に追加する試験を決めています。", "送信できませんでした。もう一度お試しください。", "すべての試験を見る"),
  nb: form("Hvilken prøve bør vi legge til?", "Kategori", "Hvilken prøve gjelder det?", "Oppgi navn på prøven, sted og dato.", "Send til John", "Sender...", "Takk for forslaget.", "Jeg leser alle forslagene når jeg velger de neste prøvene.", "Kunne ikke sende. Prøv igjen.", "Se alle prøver"),
  fi: form("Minkä kokeen haluaisit seuraavaksi?", "Luokka", "Mikä koe on kyseessä?", "Kerro kokeen nimi, paikka ja ajankohta.", "Lähetä Johnille", "Lähetetään...", "Kiitos ehdotuksestasi.", "Luen kaikki ehdotukset ja valitsen seuraavat kokeet niiden perusteella.", "Lähetys epäonnistui. Yritä uudelleen.", "Näytä kaikki kokeet"),
  hu: form("Melyik vizsgát adjuk hozzá legközelebb?", "Kategória", "Pontosan melyik vizsgára gondolsz?", "Írd meg a vizsga nevét, helyét és időpontját.", "Küldés Johnnak", "Küldés...", "Köszönöm a javaslatot!", "Minden javaslatot elolvasok, és ezek alapján választom ki a következő vizsgákat.", "Nem sikerült elküldeni. Próbáld újra.", "Az összes vizsga megtekintése"),
  ro: form("Ce examen să adăugăm?", "Categorie", "Mai exact, ce examen?", "Scrie numele examenului, locul și data.", "Trimite-i lui John", "Se trimite...", "Mulțumesc pentru sugestie.", "Citesc toate sugestiile și aleg următoarele examene pe baza lor.", "Trimiterea a eșuat. Încearcă din nou.", "Vezi toate examenele"),
  el: form("Ποια εξέταση να προσθέσουμε;", "Κατηγορία", "Ποια ακριβώς εξέταση εννοείς;", "Γράψε το όνομα, τον τόπο και την ημερομηνία της εξέτασης.", "Αποστολή στον John", "Αποστολή...", "Ευχαριστώ για την πρόταση.", "Διαβάζω όλες τις προτάσεις για να επιλέξω τις επόμενες εξετάσεις.", "Η αποστολή απέτυχε. Δοκίμασε ξανά.", "Δες όλες τις εξετάσεις"),
};
