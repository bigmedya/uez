export const SUMMIT_TITLE =
  "UEZ 2027 · Yeni Denge Arayışı · 8–11 Nisan 2027, Sapanca";
export const SUMMIT_DESCRIPTION =
  "16. Uluslararası Ekonomi Zirvesi, \"Yeni Denge Arayışı\" temasıyla 8–11 Nisan 2027'de Sapanca'da. İş dünyası 16. kez UEZ'de buluşuyor.";
export const THEME_TEXT =
  "Ticaret gerilimleri, enerji baskısı, borç yükü ve yapay zeka yatırımları dünya ekonomisini farklı yönlere çekiyor. Büyüme, istikrar ve rekabet dengeleri yeniden kuruluyor. UEZ 2027, ülkelerin ve şirketlerin bu arayışta nasıl yol alacağını tartışıyor.";
export const STRENGTH_TEXT =
  "2012'den bu yana sürekli yenilenerek ve güçlenerek, her türlü değişen konjonktüre rağmen yoluna devam eden UEZ, Türkiye'nin ekonomi gündemini belirleyen buluşma noktası.";
export const ABOUT_PARAGRAPHS = [
  "Uluslararası Ekonomi Zirvesi (UEZ), 2012 yılında Bursa'da Uludağ Ekonomi Zirvesi adıyla, 50 iş insanı ve 650 katılımcıyla yola çıktı. O günden bu yana sürekli yenilenerek ve güçlenerek, her türlü değişen konjonktüre rağmen yoluna devam ediyor.",
  "Capital, Ekonomist, CEOLife ve Start Up dergilerinin editoryal gücüyle düzenlenen zirve, yıllar içinde Türkiye'den ve dünyadan üst düzey konuşmacıları ve iş dünyasının liderlerini bir araya getiren bir platforma dönüştü. Pandemi döneminde 2021'de bahar ve güz olmak üzere iki kez hibrit formatta İstanbul'da düzenlenen UEZ, 2022'de tamamen yenilenen formatıyla Sapanca'ya taşındı. 2025'te ise zirvenin adı, uluslararası kimliğini yansıtacak şekilde Uluslararası Ekonomi Zirvesi olarak yenilendi.",
  "UEZ sahnesi bugüne kadar Fransa eski Cumhurbaşkanı François Hollande, Almanya'nın 10. Cumhurbaşkanı Christian Wulff, İtalya eski Başbakanı Enrico Letta, İsveç eski Başbakanı Fredrik Reinfeldt, İspanya eski Başbakanı José Luis Rodríguez Zapatero ve Danimarka eski Başbakanı Helle Thorning-Schmidt gibi devlet ve hükümet başkanlarını ağırladı. Ekonomi yönetiminin açılış konuşmalarının yanı sıra Nouriel Roubini, Yanis Varoufakis ve Lord Philip Hammond gibi isimler zirvede konuştu. Türk iş dünyasından ise 160'ı aşkın CEO, yönetim kurulu başkanı ve genel müdür UEZ sahnesinde yer aldı.",
  "2026'da \"Büyük Dönüşüm\" temasıyla 1.500'ü aşkın katılımcıyı ağırlayan zirve, 2.078 haberle 81,4 milyonluk medya erişimine ulaştı.",
  "UEZ 2027, 8–11 Nisan 2027'de Sapanca'da \"Yeni Denge Arayışı\" temasıyla 16. kez iş dünyasını bir araya getiriyor.",
];
export const SOCIAL_LINKS = [
  ["Instagram", "https://www.instagram.com/uluslararasiekonomizirvesi/"],
  ["LinkedIn", "https://www.linkedin.com/company/uluslararasiekonomizirvesi"],
  ["YouTube", "https://www.youtube.com/@UluslararasiEkonomiZirvesi"],
  ["X", "https://x.com/UEkonomiZirvesi"],
  ["Facebook", "https://www.facebook.com/UEkonomiZirvesi"],
] as const;
// Dates are explicit in Türkiye time; an opening time has not been announced.
export const COUNTDOWN_VISIBLE_AT = Date.parse("2027-03-08T00:00:00+03:00");
export const SUMMIT_START_AT = Date.parse("2027-04-08T00:00:00+03:00");
export function summitCountdown(now: number, showBeforeMarch = false) {
  if (
    (!showBeforeMarch && now < COUNTDOWN_VISIBLE_AT) ||
    now >= SUMMIT_START_AT
  )
    return null;
  const minutes = Math.ceil((SUMMIT_START_AT - now) / 60000);
  return {
    days: Math.floor(minutes / 1440),
    hours: Math.floor((minutes % 1440) / 60),
    minutes: minutes % 60,
  };
}
