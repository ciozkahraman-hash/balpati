import { Star } from "lucide-react";

const testimonials = [
  {
    text: "Çocuğumuz ilk günden itibaren severek gelmeye başladı. Öğretmenlerin ilgisi ve sıcak yaklaşımları sayesinde çok kısa sürede alıştı.",
  },
  {
    text: "İngilizce ve robotik kodlama etkinlikleri beklentimizin çok üzerinde. Gönül rahatlığıyla tavsiye ediyoruz.",
  },
  {
    text: "Temiz, güvenli ve düzenli bir ortam. Çocuğumuz hem eğleniyor hem de her gün yeni şeyler öğreniyor.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-28 bg-white"
    >
      <div className="container-custom">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-yellow-100 px-5 py-2 text-sm font-semibold text-yellow-700">
            VELİ GÖRÜŞLERİ
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Velilerimiz Ne Diyor?
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Çocuklarını bize emanet eden ailelerimizin memnuniyeti bizim için
            en büyük motivasyondur.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">
                      {testimonials.map((item, index) => (
            <div
              key={index}
              className="group rounded-[32px] border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl"
            >
              {/* Yıldızlar */}

              <div className="mb-6 flex gap-1">

                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}

              </div>

              {/* Yorum */}

              <p className="leading-8 text-slate-600">
                "{item.text}"
              </p>

              {/* Alt Bilgi */}

              <div className="mt-8 flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-lg font-bold text-emerald-700">
                  👨‍👩‍👧
                </div>

                <div>

                  <h4 className="font-bold text-slate-900">
                    Balpati Velisi
                  </h4>

                  <p className="text-sm text-slate-500">
                    Doğrulanmış Veli Görüşü
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Alt Bilgi Kutusu */}

        <div className="mt-20 rounded-[36px] bg-gradient-to-r from-yellow-400 to-orange-400 p-10 text-center shadow-xl">

          <h3 className="text-3xl font-bold text-white">
            Velilerimizin Güveni En Büyük Referansımızdır
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-yellow-50">
            Balpati Gündüz Bakımevi olarak çocuklarımızın mutluluğunu ve
            ailelerimizin memnuniyetini her zaman ön planda tutuyoruz.
            Sevgi dolu yaklaşımımız ve kaliteli eğitim anlayışımız sayesinde
            her gün daha fazla ailenin güvenini kazanıyoruz.
          </p>

        </div>

      </div>
    </section>
  );
}
        