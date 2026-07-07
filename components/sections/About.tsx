import {
  HeartHandshake,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

const values = [
  {
    icon: HeartHandshake,
    title: "Sevgi Dolu Yaklaşım",
    text: "Her çocuğun kendini değerli, mutlu ve güvende hissettiği sıcak bir eğitim ortamı sunuyoruz.",
    color: "bg-pink-100 text-pink-500",
  },
  {
    icon: ShieldCheck,
    title: "Güvenli Eğitim Ortamı",
    text: "Hijyenik sınıflarımız ve güvenli eğitim anlayışımızla velilerimizin içi rahat olur.",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: GraduationCap,
    title: "Modern Eğitim Anlayışı",
    text: "Oyun temelli öğrenme modeliyle çocuklarımızın sosyal ve bilişsel gelişimini destekliyoruz.",
    color: "bg-orange-100 text-orange-500",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F8FBFF] py-28"
    >
      <div className="container-custom">

        <div className="mx-auto max-w-4xl text-center">

          <span className="rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold text-emerald-700">
            HAKKIMIZDA
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Balpati'de Her Çocuk Özeldir
          </h2>

          <p className="mt-8 text-lg leading-9 text-slate-600">

            Balpati Gündüz Bakımevi olarak çocuklarımızın sadece akademik değil,
            sosyal, duygusal ve kişisel gelişimlerini de önemsiyoruz.

            <br />
            <br />

            Sevgi, güven ve kaliteli eğitim anlayışımız ile çocuklarımızın
            geleceğe mutlu ve özgüvenli bireyler olarak hazırlanmasını
            hedefliyoruz.

          </p>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
                      {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <div
                key={index}
                className="group rounded-[32px] border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${value.color}`}
                >
                  <Icon size={32} />
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {value.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {value.text}
                </p>

                <div className="mt-8 h-1 w-0 rounded-full bg-emerald-500 transition-all duration-300 group-hover:w-20" />
              </div>
            );
          })}
        </div>

        {/* Alt Vurgu Alanı */}

        <div className="mt-20 rounded-[36px] bg-gradient-to-r from-emerald-500 to-teal-500 p-10 text-center text-white shadow-xl">

          <h3 className="text-3xl font-bold">
            Balpati'de Çocuklarımız...
          </h3>

          <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-3">

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
              <h4 className="text-xl font-semibold">
                😊 Eğlenerek Öğrenir
              </h4>
              <p className="mt-3 text-emerald-50 leading-7">
                Oyun temelli etkinliklerle öğrenmeyi keyifli hale getiriyoruz.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
              <h4 className="text-xl font-semibold">
                🌱 Keşfederek Gelişir
              </h4>
              <p className="mt-3 text-emerald-50 leading-7">
                Merak duygusunu destekleyen etkinliklerle gelişimlerini teşvik ediyoruz.
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
              <h4 className="text-xl font-semibold">
                ❤️ Güvenle Büyür
              </h4>
              <p className="mt-3 text-emerald-50 leading-7">
                Sevgi, saygı ve güven ortamında çocuklarımızın özgüvenini güçlendiriyoruz.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
        