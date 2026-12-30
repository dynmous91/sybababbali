import type { Locale } from "@/config/site";

export type ServiceSlug =
  | "car-rental-with-driver"
  | "airport-transfer"
  | "bali-tours"
  | "atv-rafting"
  | "water-sports";

export interface ServiceCopy {
  /** Text of links to the page. Names the service, so it makes sense on its own. */
  linkLabel: string;
  title: string;
  intro: string;
  detailsTitle: string;
  details: string[];
  faq: { question: string; answer: string }[];
}

export interface ServicePageData {
  slug: ServiceSlug;
  image: string;
  related: ServiceSlug[];
  /** Pages are served in Arabic, so search metadata is Arabic only. No SAR amounts: they follow the exchange rate. */
  meta: { title: string; description: string };
  copy: Record<Locale, ServiceCopy>;
}

/**
 * Text of the service pages. Prices, cars, packages and stops come from the other data files.
 * Durations, inclusions and overtime repeat what the car section and the terms say: keep them in step.
 */
export const SERVICE_PAGES: Record<ServiceSlug, ServicePageData> = {
  "car-rental-with-driver": {
    slug: "car-rental-with-driver",
    image: "/images/cars/new-alphard/front.jpg",
    related: ["airport-transfer", "bali-tours", "atv-rafting"],
    meta: {
      title: "تأجير سيارة مع سائق في بالي | SYABAB Bali",
      description:
        "استأجر سيارة مع سائق خاص في بالي بسعر يومي واضح يشمل الوقود. 7 موديلات من أفانزا إلى ألفارد وهايس تتسع حتى 15 راكباً، والحجز عبر واتساب.",
    },
    copy: {
      ar: {
        linkLabel: "تفاصيل تأجير سيارة مع سائق",
        title: "تأجير سيارة مع سائق في بالي",
        intro:
          "سيارة خاصة مع سائق ووقود بسعر يومي واضح، للعائلات والمجموعات من 5 إلى 15 راكباً.",
        detailsTitle: "ما الذي يشمله السعر؟",
        details: [
          "السيارة والسائق الخاص والوقود",
          "استخدام يومي من 8 إلى 10 ساعات",
          "كل ساعة إضافية بنسبة 10% من سعر السيارة اليومي",
          "حتى 5 وجهات في جولة اليوم الواحد",
        ],
        faq: [
          {
            question: "هل يشمل السعر السائق والوقود؟",
            answer: "نعم، يشمل السعر اليومي السيارة والسائق الخاص والوقود لمدة 8 إلى 10 ساعات.",
          },
          {
            question: "كم تكلفة الساعة الإضافية؟",
            answer: "تُحتسب كل ساعة إضافية بنسبة 10% من سعر السيارة اليومي.",
          },
          {
            question: "ما السيارة المناسبة لمجموعة كبيرة؟",
            answer:
              "تتسع هايس كوميوتر وهايس بريميو لـ 15 راكباً. للعائلات الصغيرة تتسع أفانزا وإنوفا ريبورن لـ 6 ركاب.",
          },
          {
            question: "كيف أؤكد الحجز؟",
            answer:
              "أرسل لنا التاريخ وعدد الركاب عبر واتساب. يصبح الحجز مؤكداً بعد أن نؤكد لك التوفر والسعر.",
          },
        ],
      },
      en: {
        linkLabel: "Car rental with driver",
        title: "Car Rental with Driver in Bali",
        intro:
          "A private car with driver and fuel at a clear daily price, for families and groups of 5 to 15 passengers.",
        detailsTitle: "What does the price include?",
        details: [
          "Car, private driver and fuel",
          "8 to 10 hours of use per day",
          "Each additional hour costs 10% of the daily car price",
          "Up to 5 stops on a one-day tour",
        ],
        faq: [
          {
            question: "Are the driver and fuel included?",
            answer:
              "Yes. The daily price includes the car, a private driver and fuel for 8 to 10 hours.",
          },
          {
            question: "How much is an additional hour?",
            answer: "Each additional hour costs 10% of the daily car price.",
          },
          {
            question: "Which car suits a large group?",
            answer:
              "The Hiace Commuter and Hiace Premio seat 15 passengers. For small families, the Avanza and Innova Reborn seat 6.",
          },
          {
            question: "How do I confirm a booking?",
            answer:
              "Send us your date and number of passengers on WhatsApp. The booking is confirmed once we confirm availability and price.",
          },
        ],
      },
      id: {
        linkLabel: "Sewa mobil dengan supir",
        title: "Sewa Mobil dengan Supir di Bali",
        intro:
          "Mobil privat lengkap dengan supir dan BBM dengan harga harian yang jelas, untuk keluarga dan rombongan 5 sampai 15 penumpang.",
        detailsTitle: "Apa saja yang termasuk?",
        details: [
          "Mobil, supir pribadi, dan BBM",
          "Pemakaian 8 sampai 10 jam per hari",
          "Setiap jam tambahan 10% dari harga mobil per hari",
          "Hingga 5 tempat untuk tour satu hari",
        ],
        faq: [
          {
            question: "Apakah harga sudah termasuk supir dan BBM?",
            answer:
              "Ya. Harga harian sudah termasuk mobil, supir pribadi, dan BBM untuk 8 sampai 10 jam.",
          },
          {
            question: "Berapa biaya jam tambahan?",
            answer: "Setiap jam tambahan dikenakan biaya 10% dari harga mobil per hari.",
          },
          {
            question: "Mobil apa yang cocok untuk rombongan besar?",
            answer:
              "Hiace Commuter dan Hiace Premio muat 15 penumpang. Untuk keluarga kecil, Avanza dan Innova Reborn muat 6 penumpang.",
          },
          {
            question: "Bagaimana cara memastikan pemesanan?",
            answer:
              "Kirim tanggal dan jumlah penumpang melalui WhatsApp. Pemesanan sah setelah kami mengonfirmasi ketersediaan dan harga.",
          },
        ],
      },
    },
  },
  "airport-transfer": {
    slug: "airport-transfer",
    image: "/images/testimonials/story-1.jpg",
    related: ["car-rental-with-driver", "bali-tours"],
    meta: {
      title: "استقبال مطار بالي وتوصيل خاص | SYABAB Bali",
      description:
        "استقبال خاص من مطار نجوراه راي الدولي في بالي وتوصيل إلى الفندق أو الفيلا بسيارة مع سائق، للعائلات والمجموعات حتى 15 راكباً. اطلب السعر عبر واتساب.",
    },
    copy: {
      ar: {
        linkLabel: "تفاصيل استقبال مطار بالي",
        title: "استقبال مطار بالي وتوصيل خاص",
        intro:
          "نستقبلك في مطار نجوراه راي الدولي ونوصلك بسيارة خاصة مع سائق إلى مكان إقامتك في بالي.",
        detailsTitle: "ماذا ترسل لنا عبر واتساب؟",
        details: [
          "رقم الرحلة وتاريخ الوصول وموعده",
          "اسم الفندق أو الفيلا والمنطقة",
          "عدد الركاب وعدد الحقائب",
          "أي طلبات خاصة، لنؤكد لك إمكانية توفيرها",
        ],
        faq: [
          {
            question: "كم سعر التوصيل من مطار بالي؟",
            answer:
              "يعتمد السعر على السيارة ومكان الوصول. أرسل لنا التفاصيل عبر واتساب ونؤكد لك السعر قبل الحجز.",
          },
          {
            question: "كيف أختار السيارة المناسبة؟",
            answer:
              "أخبرنا بعدد الركاب والحقائب لنقترح السيارة المناسبة. تتسع سياراتنا من 5 إلى 15 راكباً.",
          },
          {
            question: "هل يمكن حجز السيارة لبقية أيام الرحلة؟",
            answer: "نعم، يمكنك حجز سيارة يومية مع سائق ووقود لمدة 8 إلى 10 ساعات في اليوم.",
          },
        ],
      },
      en: {
        linkLabel: "Bali airport transfer",
        title: "Private Bali Airport Transfer",
        intro:
          "We meet you at Ngurah Rai International Airport and take you to your accommodation in Bali in a private car with driver.",
        detailsTitle: "What should you send us on WhatsApp?",
        details: [
          "Flight number, arrival date and time",
          "Name and area of your hotel or villa",
          "Number of passengers and bags",
          "Any special requests, so we can confirm whether we can arrange them",
        ],
        faq: [
          {
            question: "How much is a transfer from Bali airport?",
            answer:
              "The price depends on the car and your destination. Send us the details on WhatsApp and we confirm the price before you book.",
          },
          {
            question: "How do I choose the right car?",
            answer:
              "Tell us how many passengers and bags you have and we will suggest a car. Our vehicles seat 5 to 15 passengers.",
          },
          {
            question: "Can I book a car for the rest of the trip?",
            answer:
              "Yes. You can book a daily car with driver and fuel for 8 to 10 hours per day.",
          },
        ],
      },
      id: {
        linkLabel: "Antar jemput bandara Bali",
        title: "Antar Jemput Bandara Bali",
        intro:
          "Kami menjemput Anda di Bandara Internasional Ngurah Rai dan mengantar ke tempat menginap di Bali dengan mobil privat dan supir.",
        detailsTitle: "Apa yang perlu dikirim lewat WhatsApp?",
        details: [
          "Nomor penerbangan, tanggal, dan jam tiba",
          "Nama serta area hotel atau villa",
          "Jumlah penumpang dan koper",
          "Permintaan khusus, agar kami pastikan bisa disediakan atau tidak",
        ],
        faq: [
          {
            question: "Berapa harga antar jemput bandara?",
            answer:
              "Harga tergantung mobil dan tujuan. Kirim detailnya melalui WhatsApp dan kami konfirmasi harganya sebelum Anda memesan.",
          },
          {
            question: "Bagaimana memilih mobil yang sesuai?",
            answer:
              "Beri tahu jumlah penumpang dan koper, lalu kami sarankan mobilnya. Kendaraan kami muat 5 sampai 15 penumpang.",
          },
          {
            question: "Bisakah memesan mobil untuk hari berikutnya?",
            answer:
              "Bisa. Anda dapat memesan mobil harian dengan supir dan BBM untuk 8 sampai 10 jam per hari.",
          },
        ],
      },
    },
  },
  "bali-tours": {
    slug: "bali-tours",
    image: "/images/places/kintamani.jpg",
    related: ["car-rental-with-driver", "atv-rafting", "water-sports"],
    meta: {
      title: "جولات بالي الخاصة: أوبود وكينتاماني وبيدوغول | SYABAB",
      description:
        "جولات يومية خاصة في بالي مع سائق: أوبود، كينتاماني، بيدوغول، نوسا دوا وكوتا، وغيانيار. اختر حتى 5 وجهات في اليوم ونسق مسارك عبر واتساب.",
    },
    copy: {
      ar: {
        linkLabel: "تفاصيل جولات أوبود وكينتاماني وبيدوغول",
        title: "جولات بالي الخاصة مع سائق",
        intro:
          "اختر المنطقة والوجهات التي تفضلها، من مدرجات الأرز في أوبود إلى بركان باتور في كينتاماني وشواطئ الجنوب.",
        detailsTitle: "كيف تُرتب الجولة؟",
        details: [
          "اختر منطقة واحدة وحتى 5 وجهات لليوم",
          "مدة الجولة من 8 إلى 10 ساعات",
          "تُحسب الجولة بسعر السيارة اليومي شاملاً السائق والوقود",
          "الأنشطة مثل التجديف ودبابات ATV لها أسعار منفصلة للشخص",
        ],
        faq: [
          {
            question: "كم وجهة يمكن زيارتها في يوم واحد؟",
            answer:
              "حتى 5 وجهات في جولة من 8 إلى 10 ساعات، لأن الوقت لا يكفي لزيارة جميع الأماكن في المنطقة.",
          },
          {
            question: "كم سعر الجولة؟",
            answer:
              "تعتمد على السيارة التي تختارها، ويشمل سعرها اليومي السائق والوقود. نؤكد لك السعر النهائي عبر واتساب.",
          },
          {
            question: "هل يمكن إضافة نشاط إلى الجولة؟",
            answer:
              "نعم، يمكن إضافة التجديف أو دبابات ATV أو الرياضات المائية بسعر منفصل للشخص.",
          },
        ],
      },
      en: {
        linkLabel: "Ubud, Kintamani and Bedugul tours",
        title: "Private Bali Tours with Driver",
        intro:
          "Choose your area and stops, from the rice terraces of Ubud to the Batur volcano in Kintamani and the southern beaches.",
        detailsTitle: "How does a tour work?",
        details: [
          "Choose one area and up to 5 stops for the day",
          "Tours last 8 to 10 hours",
          "You pay the daily car price, with driver and fuel included",
          "Activities such as rafting and ATV are priced separately per person",
        ],
        faq: [
          {
            question: "How many places can we visit in a day?",
            answer:
              "Up to 5 stops in 8 to 10 hours. There is not enough time to visit every place in an area.",
          },
          {
            question: "How much is a tour?",
            answer:
              "It depends on the car you choose. Its daily price includes the driver and fuel. We confirm the final price on WhatsApp.",
          },
          {
            question: "Can we add an activity to the tour?",
            answer:
              "Yes. You can add rafting, ATV or water sports at a separate price per person.",
          },
        ],
      },
      id: {
        linkLabel: "Tour Ubud, Kintamani, dan Bedugul",
        title: "Tour Bali Privat dengan Supir",
        intro:
          "Pilih wilayah dan tempat yang Anda suka, dari terasering Ubud sampai Gunung Batur di Kintamani dan pantai selatan.",
        detailsTitle: "Bagaimana tour diatur?",
        details: [
          "Pilih satu wilayah dan hingga 5 tempat per hari",
          "Durasi tour 8 sampai 10 jam",
          "Tour dihitung dari harga mobil per hari, termasuk supir dan BBM",
          "Aktivitas seperti rafting dan ATV dihitung terpisah per orang",
        ],
        faq: [
          {
            question: "Berapa tempat yang bisa dikunjungi dalam sehari?",
            answer:
              "Hingga 5 tempat dalam 8 sampai 10 jam. Waktunya tidak cukup untuk mengunjungi semua tempat di satu wilayah.",
          },
          {
            question: "Berapa harga tour?",
            answer:
              "Tergantung mobil yang dipilih. Harga hariannya sudah termasuk supir dan BBM. Harga akhir kami konfirmasi melalui WhatsApp.",
          },
          {
            question: "Bisakah menambah aktivitas?",
            answer:
              "Bisa. Anda dapat menambah rafting, ATV, atau water sport dengan harga terpisah per orang.",
          },
        ],
      },
    },
  },
  "atv-rafting": {
    slug: "atv-rafting",
    image: "/images/activities/atv-trail.webp",
    related: ["water-sports", "bali-tours", "car-rental-with-driver"],
    meta: {
      title: "دبابات ATV وتجديف في بالي بالأسعار | SYABAB Bali",
      description:
        "أسعار دبابات Kuber ATV الفردية والثنائية، وتجديف BMW Rafting بقارب خاص، وفلاينج فوكس في بالي. الأسعار للشخص بالريال السعودي والحجز عبر واتساب.",
    },
    copy: {
      ar: {
        linkLabel: "تفاصيل دبابات ATV والتجديف",
        title: "دبابات ATV وتجديف النهر في بالي",
        intro:
          "دبابات Kuber ATV فردية أو ثنائية، وتجديف BMW Rafting بقارب خاص، وفلاينج فوكس، بأسعار واضحة للشخص.",
        detailsTitle: "قبل الحجز",
        details: [
          "الأسعار للشخص الواحد",
          "الحد الأدنى للتجديف ودبابات ATV شخصان",
          "رحلة التجديف ساعتان، ومسار ATV ساعة أو ساعة ونصف",
          "تشمل باقات التجديف وATV وجبة ومشروبات",
        ],
        faq: [
          {
            question: "ما الفرق بين ATV الفردي والثنائي؟",
            answer: "في الفردي يقود كل شخص دباباً، وفي الثنائي يتشارك شخصان دباباً واحداً.",
          },
          {
            question: "ماذا يشمل سعر التجديف؟",
            answer: "يشمل قارباً خاصاً وجولة ساعتين ووجبة ومشروبات ومنشفة.",
          },
          {
            question: "هل المواصلات مشمولة في السعر؟",
            answer:
              "أسعار الأنشطة لا تذكر المواصلات. يمكنك إضافة سيارة مع سائق، ونؤكد لك التفاصيل عبر واتساب.",
          },
        ],
      },
      en: {
        linkLabel: "ATV and rafting",
        title: "ATV and River Rafting in Bali",
        intro:
          "Single or tandem Kuber ATV rides, BMW Rafting in a private boat, and flying fox, at clear prices per person.",
        detailsTitle: "Before you book",
        details: [
          "Prices are per person",
          "Rafting and ATV need at least 2 people",
          "Rafting takes 2 hours; ATV rides take 1 or 1.5 hours",
          "Rafting and ATV packages include a meal and drinks",
        ],
        faq: [
          {
            question: "What is the difference between single and tandem ATV?",
            answer: "On a single, each person rides their own ATV. On a tandem, two people share one.",
          },
          {
            question: "What does the rafting price include?",
            answer: "A private boat, a 2-hour journey, a meal and drinks, and a towel.",
          },
          {
            question: "Is transport included?",
            answer:
              "Transport is not listed in the activity prices. You can add a car with driver, and we confirm the details on WhatsApp.",
          },
        ],
      },
      id: {
        linkLabel: "ATV dan rafting",
        title: "ATV dan Rafting di Bali",
        intro:
          "Kuber ATV single atau tandem, BMW Rafting dengan private boat, dan flying fox, dengan harga per orang yang jelas.",
        detailsTitle: "Sebelum memesan",
        details: [
          "Harga dihitung per orang",
          "Rafting dan ATV minimal 2 orang",
          "Rafting 2 jam, ATV 1 atau 1,5 jam",
          "Paket rafting dan ATV termasuk makan dan minum",
        ],
        faq: [
          {
            question: "Apa beda ATV single dan tandem?",
            answer: "Single berarti 1 motor untuk 1 orang. Tandem berarti 1 motor untuk 2 orang.",
          },
          {
            question: "Apa saja yang termasuk dalam harga rafting?",
            answer: "Private boat, perjalanan 2 jam, makan dan minum, serta handuk.",
          },
          {
            question: "Apakah transportasi sudah termasuk?",
            answer:
              "Transportasi tidak tercantum dalam harga aktivitas. Anda bisa menambah mobil dengan supir, dan detailnya kami konfirmasi melalui WhatsApp.",
          },
        ],
      },
    },
  },
  "water-sports": {
    slug: "water-sports",
    image: "/images/activities/watersport-jetski.webp",
    related: ["atv-rafting", "bali-tours", "car-rental-with-driver"],
    meta: {
      title: "الرياضات المائية في تانجونج بينوا بالي | SYABAB Bali",
      description:
        "10 باقات رياضات مائية في تانجونج بينوا بالي: جيت سكي، باراسيلنج، قارب الموز، سنوركلينج وغوص. أسعار واضحة للشخص والحجز عبر واتساب.",
    },
    copy: {
      ar: {
        linkLabel: "تفاصيل الرياضات المائية",
        title: "الرياضات المائية في تانجونج بينوا",
        intro:
          "10 باقات تجمع بين جيت سكي وباراسيلنج وقارب الموز والسنوركلينج والغوص على شاطئ تانجونج بينوا.",
        detailsTitle: "ما الذي تشمله الباقات؟",
        details: [
          "سترة النجاة والمعدات ومدرب معتمد",
          "من نشاطين إلى 3 أنشطة في كل باقة",
          "الأسعار للشخص الواحد",
        ],
        faq: [
          {
            question: "أين تقام الرياضات المائية؟",
            answer: "في تانجونج بينوا جنوب بالي، بالقرب من نوسا دوا.",
          },
          {
            question: "أي الباقات تشمل جيت سكي؟",
            answer: "الباقة F والباقة I.",
          },
          {
            question: "هل يمكن دمجها مع جولة في نوسا دوا وكوتا؟",
            answer:
              "نعم، يمكن أن تكون الرياضات المائية إحدى محطات جولة نوسا دوا وكوتا مع سيارة وسائق.",
          },
        ],
      },
      en: {
        linkLabel: "Tanjung Benoa water sports",
        title: "Water Sports in Tanjung Benoa",
        intro:
          "10 packages combining jet ski, parasailing, banana boat, snorkeling and diving at Tanjung Benoa beach.",
        detailsTitle: "What do the packages include?",
        details: [
          "Life vest, gear and a certified guide",
          "2 to 3 activities in each package",
          "Prices are per person",
        ],
        faq: [
          {
            question: "Where do the water sports take place?",
            answer: "In Tanjung Benoa in southern Bali, near Nusa Dua.",
          },
          { question: "Which packages include jet ski?", answer: "Package F and package I." },
          {
            question: "Can we combine them with a Nusa Dua and Kuta tour?",
            answer:
              "Yes. Water sports can be one of the stops on a Nusa Dua and Kuta tour with a car and driver.",
          },
        ],
      },
      id: {
        linkLabel: "Water sport Tanjung Benoa",
        title: "Water Sport di Tanjung Benoa",
        intro:
          "10 paket kombinasi jet ski, parasailing, banana boat, snorkeling, dan diving di pantai Tanjung Benoa.",
        detailsTitle: "Apa saja yang termasuk?",
        details: [
          "Pelampung, peralatan, dan pemandu",
          "2 sampai 3 permainan per paket",
          "Harga dihitung per orang",
        ],
        faq: [
          {
            question: "Di mana lokasi water sport?",
            answer: "Di Tanjung Benoa, Bali selatan, dekat Nusa Dua.",
          },
          { question: "Paket mana yang termasuk jet ski?", answer: "Paket F dan paket I." },
          {
            question: "Bisakah digabung dengan tour Nusa Dua dan Kuta?",
            answer:
              "Bisa. Water sport bisa menjadi salah satu tempat dalam tour Nusa Dua dan Kuta dengan mobil dan supir.",
          },
        ],
      },
    },
  },
};

export const SERVICE_SLUGS = Object.keys(SERVICE_PAGES) as ServiceSlug[];
