import {
  MapPin,
  Phone,
  Clock3,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#F8FBFF] py-28"
    >
      <div className="container-custom">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold text-emerald-700">
            İLETİŞİM
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Bizimle İletişime Geçin
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Balpati Gündüz Bakımevi hakkında bilgi almak veya kreşimizi
            ziyaret etmek için bizimle iletişime geçebilirsiniz.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Adres */}

          <div className="rounded-[32px] bg-white p-8 shadow-sm">

            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100">

              <MapPin
                className="text-emerald-600"
                size={30}
              />

            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Adres
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              Fatih Mahallesi<br />
              117. Sokak No:18<br />
              Gölhisar / Burdur
            </p>

          </div>

          {/* Telefon */}

          <div className="rounded-[32px] bg-white p-8 shadow-sm">

            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100">

              <Phone
                className="text-orange-500"
                size={30}
              />

            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Telefon
            </h3>

            <a
              href="tel:+905343084859"
              className="mt-4 block text-lg font-semibold text-emerald-600 hover:underline"
            >
              0534 308 48 59
            </a>

          </div>

          {/* Çalışma Saatleri */}

          <div className="rounded-[32px] bg-white p-8 shadow-sm">

            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100">

              <Clock3
                className="text-sky-600"
                size={30}
              />

            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              Çalışma Saatleri
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              Pazartesi - Cuma
              <br />
              08:00 - 18:00
            </p>

          </div>

        </div>
                {/* Google Harita */}

        <div className="mt-16 overflow-hidden rounded-[36px] shadow-xl">

          <iframe
          title="Balpati Gündüz Bakımevi Konum"
            src="https://www.google.com/maps?q=Balpati+Gündüz+Bakımevi+Gölhisar&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />

        </div>

        {/* Alt Bilgi Alanı */}

        <div className="mt-16 rounded-[36px] bg-gradient-to-r from-emerald-500 to-teal-500 p-10 text-center text-white shadow-xl">

          <h3 className="text-3xl font-bold">
            Sizleri Balpati Gündüz Bakımevi'ne Bekliyoruz
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-emerald-50">
            Kreşimizi yakından görmek, eğitim programlarımız hakkında bilgi almak
            ve çocuklarımız için hazırladığımız sıcak ortamı keşfetmek için
            bizimle iletişime geçebilirsiniz.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <a
              href="tel:+905343084859"
              className="rounded-full bg-white px-8 py-4 font-semibold text-emerald-600 transition hover:scale-105"
            >
              📞 Hemen Ara
            </a>

            <a
              href="https://wa.me/905343084859"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-emerald-600"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}