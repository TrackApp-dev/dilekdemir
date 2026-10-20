export type ProcessStep = {
  step: string;
  title: string;
  duration: string;
  description: string;
  details: string[];
};

/**
 * Süreç adımları.
 *
 * Not: Bilinçli olarak bir "ön görüşme" adımı yoktur. Ayrı bir ön görüşme
 * basamağı listelemek, danışan adayında "bunu yapmazsam eksik kalır" hissi
 * yaratıyordu; ilk temas zaten iletişim bölümü üzerinden kuruluyor.
 */
export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Değerlendirme Seansları",
    duration: "1 – 3 görüşme",
    description:
      "Yetişkinler için kişinin ve sorunun öyküsünün alındığı, terapiden beklentilerin konuşulduğu görüşmelerdir. Çocuklar için değerlendirme süreci duruma göre şekillenebilir.",
    details: [
      "Kişinin ve sorunun öyküsü alınır",
      "Gerekli durumlarda yaşa uygun değerlendirme araçları kullanılabilir",
      "Çocuklar için aile onayıyla okul ve diğer uzmanlarla iş birliği planlanabilir",
    ],
  },
  {
    step: "02",
    title: "Danışmanlık Süreci",
    duration: "Haftalık görüşmeler",
    description:
      "Birlikte belirlediğimiz hedefler doğrultusunda düzenli görüşmelerle ilerleriz.",
    details: [
      "Görüşmeler genellikle haftada bir, 45–50 dakikadır",
      "Çocuk görüşmelerine düzenli ebeveyn görüşmeleri eşlik edebilir",
      "Süre; ihtiyaca göre belirlenir, süreç boyunca birlikte gözden geçirilir",
    ],
  },
  {
    step: "03",
    title: "Takip ve Geri Bildirim",
    duration: "Süreç boyunca",
    description:
      "Kazanımların günlük yaşama taşınması ve kalıcı olması için düzenli değerlendirme yapılabilir.",
    details: [
      "Belirli aralıklarla ilerleme birlikte gözden geçirilebilir",
      "Süreç sonlandırıldıktan sonra takip görüşmeleri planlanabilir",
      "Evde ve okulda uygulanabilecek öneriler paylaşılabilir",
    ],
  },
];
