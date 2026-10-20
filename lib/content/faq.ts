export type FaqItem = {
  question: string;
  answer: string;
  /** Ana sayfada ve randevu sayfasında gösterilecek mi */
  featured?: boolean;
};

export const faqIntro =
  "Psikolojik danışmanlık sürecine başlamadan önce merak edebileceğiniz soruların yanıtlarını burada bulabilirsiniz.";

export const faqItems: FaqItem[] = [
  {
    question: "İlk görüşme nasıl gerçekleşir?",
    answer:
      "İlk görüşmede sizi buraya getiren konuları, beklentilerinizi ve ihtiyaçlarınızı birlikte ele alırız. Kendinizi rahatça ifade edebileceğiniz, yargılanmadığınız bir alan oluşturmaya önem veririm. Görüşmenin sonunda danışmanlık sürecinin ihtiyaçlarınıza uygunluğunu ve nasıl ilerleyebileceğimizi birlikte değerlendiririz.",
    featured: true,
  },
  {
    question: "Seanslar ne kadar sürer ve hangi sıklıkta yapılır?",
    answer:
      "Seans süresi ve görüşme sıklığı; danışanın yaşına, ihtiyaçlarına ve çalışılan konuya göre değişebilir. Genellikle bireysel görüşmeler 45–50 dakika sürer. Görüşmeler çoğunlukla haftalık planlanır; ancak sıklık, sürecin ihtiyaçlarına göre birlikte değerlendirilir.",
    featured: true,
  },
  {
    question: "Online görüşme yapılabiliyor mu?",
    answer:
      "Online görüşme olanağı, başvuru nedenine ve danışanın ihtiyaçlarına göre değerlendirilir. Uygun olduğu durumlarda gizliliğin korunabildiği, sakin ve özel bir ortamdan görüşmeye katılmak önemlidir. Uygunluk ve teknik koşullar ilk iletişim sırasında netleştirilebilir.",
    featured: true,
  },
  {
    question: "Çocuk danışmanlığı hangi yaş gruplarını kapsar?",
    answer:
      "Çocuklarla yürütülen çalışmalar çocuğun gelişim dönemine ve bireysel ihtiyaçlarına göre şekillenir. Duyguları ifade etme, davranışsal güçlükler, uyum sorunları, sosyal ilişkiler ve aile içi iletişim gibi konular ele alınabilir. Sürece, çocuğun ihtiyaçlarına uygun yöntemler ve gerekli durumlarda ebeveyn görüşmeleri eşlik eder.",
  },
  {
    question: "Çocuğum için danışmanlık süreci nasıl ilerler?",
    answer:
      "Çocuklarla çalışırken öncelikle ebeveynlerden çocuğun gelişimi, yaşam koşulları ve başvuru nedeni hakkında bilgi alınır. Ardından çocuğun yaşına ve ihtiyaçlarına uygun bir çalışma planı oluşturulur. Süreçte çocuğun kendini güvende hissetmesi, duygularını ifade edebilmesi ve aileyle iş birliği temel öneme sahiptir.",
  },
  {
    question: "Ebeveynlerin görüşmelere katılması gerekir mi?",
    answer:
      "Çocuğun ihtiyaçlarına ve çalışmanın niteliğine bağlı olarak ebeveyn görüşmeleri sürecin bir parçası olabilir. Bu görüşmeler, çocuğun davranışlarını ve ihtiyaçlarını daha iyi anlamaya, evde uygulanabilecek destekleyici yaklaşımlar geliştirmeye yardımcı olur. Çocuğun mahremiyeti ve gelişimsel ihtiyaçları da gözetilir.",
  },
  {
    question: "Ergen danışmanlığında gizlilik nasıl sağlanır?",
    answer:
      "Ergenin kendini rahatça ifade edebilmesi ve danışmanlık ilişkisine güven duyabilmesi önemlidir. Görüşmelerde gizlilik ilkesi gözetilir; ergen ve ebeveynlerle gizliliğin sınırları sürecin başında yaşa uygun biçimde konuşulur. Güvenlik riski veya yasal bildirim yükümlülüğü doğuran durumlarda gerekli adımlar atılır.",
  },
  {
    question: "Yetişkin danışmanlığında hangi konular ele alınabilir?",
    answer:
      "Kaygı, stres, duygu düzenleme, ilişkilerde yaşanan güçlükler, benlik algısı, yaşam geçişleri ve günlük yaşamı etkileyen düşünce ve davranış örüntüleri gibi konular üzerinde çalışılabilir. Görüşmelerin içeriği, kişinin ihtiyaçları ve birlikte belirlenen hedefler doğrultusunda şekillenir.",
  },
  {
    question: "Görüşmelerde anlattıklarım gizli tutulur mu?",
    answer:
      "Danışmanlık sürecinde paylaştığınız bilgiler gizlilik ilkesi çerçevesinde korunur. Bununla birlikte, kendinize veya bir başkasına yönelik ciddi güvenlik riski ya da mevzuat gereği bildirim yükümlülüğü bulunan durumlar gibi istisnalar olabilir. Gizliliğin kapsamı ve sınırları sürecin başlangıcında açıklanır.",
    featured: true,
  },
  {
    question: "Bilişsel Davranışçı Terapi (BDT) nedir?",
    answer:
      "Bilişsel Davranışçı Terapi; düşünceler, duygular ve davranışlar arasındaki ilişkileri anlamaya odaklanan, yapılandırılmış ve bilimsel araştırmalarla desteklenen bir terapi yaklaşımıdır. Kişinin zorlandığı durumları fark etmesine, düşünce ve davranış örüntülerini değerlendirmesine ve günlük yaşamında yeni baş etme yolları geliştirmesine yardımcı olmayı amaçlar. Uygun yaklaşım, kişinin ihtiyaçlarına göre değerlendirilir.",
  },
  {
    question: "Oyun terapisi nedir?",
    answer:
      "Oyun terapisi, çocukların kendilerini oyun aracılığıyla ifade etmelerine ve duygusal yaşantılarını anlamlandırmalarına alan açan bir çalışma biçimidir. Çocuğun gelişimsel özelliklerine ve ihtiyacına göre yapılandırılır. Oyun temelli her çalışma, tek başına oyun terapisi olarak değerlendirilmez; kullanılacak yöntemin niteliği ve uygunluğu ayrıca belirlenir.",
  },
  {
    question: "Kaç seans sürmesi gerekir?",
    answer:
      "Danışmanlık sürecinin toplam süresi için herkes için geçerli sabit bir sayı yoktur. Süre; başvuru konusu, ihtiyaçlar, belirlenen hedefler ve süreçteki ilerlemeye göre değişebilir. Süreç boyunca hedefler ve ilerleme belirli aralıklarla birlikte değerlendirilir.",
  },
  {
    question:
      "Psikolojik danışmanlığa başlamak için ciddi bir sorun yaşıyor olmam gerekir mi?",
    answer:
      "Hayır. Psikolojik danışmanlık yalnızca yoğun güçlükler yaşandığında başvurulan bir süreç değildir. Kendinizi daha iyi anlamak, duygularınızı düzenlemek, ilişkilerinizi değerlendirmek veya yaşamınızdaki değişimlere uyum sağlamak için de destek alabilirsiniz.",
    featured: true,
  },
  {
    question: "Randevu almak için ne yapmalıyım?",
    answer:
      "İletişim bölümünden benimle iletişime geçerek başvuru nedeninizi ve uygun olduğunuz zamanları paylaşabilirsiniz. İlk iletişimde görüşme biçimi, uygunluk ve randevu koşulları hakkında bilgi verilir.",
    featured: true,
  },
];

export const featuredFaqItems = faqItems.filter((f) => f.featured);
