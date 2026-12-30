import { SITE_CONFIG, type Locale } from "@/config/site";

export const TERMS_UPDATED = "2026-12-31";

export interface TermsSection {
  title: string;
  paragraphs: string[];
}

/** Durations, inclusions and overtime repeat what the car section says: keep both in step. */
export const TERMS: Record<
  Locale,
  { title: string; intro: string; updatedLabel: string; sections: TermsSection[] }
> = {
  ar: {
    title: "الشروط والأحكام",
    intro: "شروط حجز السيارات والأنشطة والجولات معنا.",
    updatedLabel: "آخر تحديث:",
    sections: [
      {
        title: "الحجز",
        paragraphs: [
          `تسري هذه الشروط على حجوزات السيارات والأنشطة والجولات لدى ${SITE_CONFIG.name}.`,
          "رسالتك عبر واتساب هي طلب حجز. يصبح الحجز مؤكداً بعد أن نؤكد لك التوفر والسعر عبر واتساب.",
        ],
      },
      {
        title: "تأجير السيارات",
        paragraphs: [
          "يشمل السعر اليومي السيارة والسائق الخاص والوقود لمدة 8 إلى 10 ساعات.",
          "تُحتسب كل ساعة إضافية بنسبة 10% من سعر السيارة اليومي.",
          "يمكن اختيار حتى 5 وجهات لجولة اليوم الواحد.",
        ],
      },
      {
        title: "الأنشطة",
        paragraphs: [
          "أسعار الأنشطة للشخص الواحد. يظهر الحد الأدنى لعدد الأشخاص وما يشمله السعر مع كل نشاط.",
        ],
      },
      {
        title: "الأسعار والدفع والإلغاء",
        paragraphs: [
          "الأسعار الأساسية بالروبية الإندونيسية. الأسعار بالريال السعودي والدولار الأمريكي تقريبية وقد تتغير مع سعر الصرف.",
          "نؤكد لك السعر النهائي وطريقة الدفع وشروط الإلغاء عبر واتساب قبل تأكيد الحجز.",
        ],
      },
      {
        title: "بياناتك",
        paragraphs: [
          "لا يطلب هذا الموقع إنشاء حساب ولا يحتوي على نموذج حجز. نستخدم ما ترسله لنا عبر واتساب للرد عليك وترتيب حجزك.",
        ],
      },
      {
        title: "التواصل",
        paragraphs: [
          `لأي سؤال عن هذه الشروط، راسلنا عبر واتساب. عنواننا: ${SITE_CONFIG.officeAddress}.`,
        ],
      },
    ],
  },
  en: {
    title: "Terms",
    intro: "Terms for booking cars, activities and tours with us.",
    updatedLabel: "Last updated:",
    sections: [
      {
        title: "Bookings",
        paragraphs: [
          `These terms apply to cars, activities and tours booked with ${SITE_CONFIG.name}.`,
          "Your WhatsApp message is a booking request. The booking is confirmed once we confirm availability and price with you on WhatsApp.",
        ],
      },
      {
        title: "Car rental",
        paragraphs: [
          "The daily price includes the car, a private driver and fuel for 8 to 10 hours.",
          "Each additional hour costs 10% of the daily car price.",
          "You can choose up to 5 stops for a one-day tour.",
        ],
      },
      {
        title: "Activities",
        paragraphs: [
          "Activity prices are per person. The minimum group size and what is included are shown with each activity.",
        ],
      },
      {
        title: "Prices, payment and cancellation",
        paragraphs: [
          "Base prices are in Indonesian rupiah. Prices in Saudi riyal and US dollars are approximate and may change with the exchange rate.",
          "We confirm the final price, payment method and cancellation terms with you on WhatsApp before you book.",
        ],
      },
      {
        title: "Your details",
        paragraphs: [
          "This website has no accounts and no booking form. We use what you send us on WhatsApp to reply and arrange your booking.",
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          `Questions about these terms? Message us on WhatsApp. Our address is ${SITE_CONFIG.officeAddress}.`,
        ],
      },
    ],
  },
  id: {
    title: "Syarat & Ketentuan",
    intro: "Syarat pemesanan mobil, aktivitas, dan tour bersama kami.",
    updatedLabel: "Terakhir diperbarui:",
    sections: [
      {
        title: "Pemesanan",
        paragraphs: [
          `Syarat ini berlaku untuk pemesanan mobil, aktivitas, dan tour di ${SITE_CONFIG.name}.`,
          "Pesan WhatsApp Anda adalah permintaan pemesanan. Pemesanan sah setelah kami mengonfirmasi ketersediaan dan harga melalui WhatsApp.",
        ],
      },
      {
        title: "Sewa mobil",
        paragraphs: [
          "Harga harian sudah termasuk mobil, supir pribadi, dan BBM untuk 8 sampai 10 jam.",
          "Setiap jam tambahan dikenakan biaya 10% dari harga mobil per hari.",
          "Anda dapat memilih hingga 5 tempat untuk tour satu hari.",
        ],
      },
      {
        title: "Aktivitas",
        paragraphs: [
          "Harga aktivitas dihitung per orang. Jumlah minimal peserta dan fasilitas yang termasuk tercantum di setiap aktivitas.",
        ],
      },
      {
        title: "Harga, pembayaran, dan pembatalan",
        paragraphs: [
          "Harga dasar dalam Rupiah. Harga dalam Riyal Saudi dan Dolar AS adalah perkiraan dan dapat berubah mengikuti kurs.",
          "Kami mengonfirmasi harga akhir, cara pembayaran, dan ketentuan pembatalan melalui WhatsApp sebelum Anda memesan.",
        ],
      },
      {
        title: "Data Anda",
        paragraphs: [
          "Situs ini tidak memiliki akun maupun formulir pemesanan. Data yang Anda kirim melalui WhatsApp kami gunakan untuk membalas dan mengatur pemesanan Anda.",
        ],
      },
      {
        title: "Kontak",
        paragraphs: [
          `Ada pertanyaan tentang syarat ini? Hubungi kami melalui WhatsApp. Alamat kami: ${SITE_CONFIG.officeAddress}.`,
        ],
      },
    ],
  },
};
