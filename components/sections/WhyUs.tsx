import {
  ShieldCheck,
  GraduationCap,
  HeartHandshake,
  Bot,
  Puzzle,
  Languages,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Güvenli ve Hijyenik Ortam",
    text: "Çocuklarımız için temiz, güvenli ve modern sınıflar sunuyoruz.",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: GraduationCap,
    title: "Deneyimli Eğitim Kadrosu",
    text: "Alanında uzman öğretmenlerimiz her çocuğa bireysel ilgi gösterir.",
    color: "bg-orange-100 text-orange-500",
  },
  {
    icon: Languages,
    title: "İngilizce Eğitimi",
    text: "Erken yaşta yabancı dil gelişimini destekleyen etkinlikler sunuyoruz.",
    color: "bg-sky-100 text-sky-600",
  },
  {
    icon: Bot,
    title: "Robotik Kodlama",
    text: "Analitik düşünmeyi geliştiren eğlenceli robotik etkinlikleri.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Puzzle,
    title: "Oyun Temelli Öğrenme",
    text: "Çocuklarımız öğrenirken aynı zamanda eğlenir ve keşfeder.",
    color: "bg-pink-100 text-pink-500",
  },
  {
    icon: HeartHandshake,
    title: "Sevgi Dolu Yaklaşım",
    text: "Her çocuğumuzun mutluluğu ve gelişimi bizim önceliğimizdir.",
    color: "bg-yellow-100 text-yellow-600",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
className="bg-[#F8FBFF] py-20 lg:py-28"    >
      <div className="container-custom">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-emerald-100 px-5 py-2 text-sm font-semibold text-emerald-700">
            NEDEN BALPATİ?
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Neden Aileler Balpati'yi Tercih Ediyor?
          </h2>

          <p className="mt-6 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Balpati Gündüz Bakımevi; güvenli eğitim ortamı, deneyimli öğretmenleri
            ve çocuklarımızın gelişimini destekleyen modern eğitim anlayışıyla
            ailelerin güvenini kazanmaktadır.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                      {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="group rounded-[32px] border border-slate-100 bg-white p-6 lg:p-8 shadow-sm transition-all duration-300 hover:-translate-y-3 hover:border-emerald-200
hover:shadow-[0_25px_60px_rgba(16,185,129,.15)]"
              >
                <div
                  className={`mb-6 flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-2xl ${feature.color}`}
                >
                  <Icon size={28} />  
                </div>

                <h3 className="text-xl lg:text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600 lg:text-base">
                  {feature.text}
                </p>

                <div className="mt-8 h-1 w-0 rounded-full bg-emerald-500 transition-all duration-300 group-hover:w-20" />
              </div>
            );
          })}
        </div>

        {/* Alt Bilgi Alanı */}

        <div className="mt-20 rounded-[36px] bg-gradient-to-r from-emerald-500 to-emerald-600 p-8 lg:p-10 text-center text-white shadow-xl">

          <h3 className="text-2xl lg:text-3xl font-bold">
            Çocuğunuzun Geleceği İçin Güvenilir Bir Başlangıç
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-base lg:text-lg leading-8 text-emerald-50">
            Balpati Gündüz Bakımevi olarak her çocuğun bireysel gelişimini
            destekleyen, güvenli ve sevgi dolu bir eğitim ortamı sunuyoruz.
            Amacımız çocuklarımızın mutlu, özgüvenli ve öğrenmeye istekli
            bireyler olarak yetişmesine katkı sağlamaktır.
          </p>

          <a
            href="#programs"
            className="mt-8 inline-flex items-center rounded-full bg-white px-7 py-3.5 font-semibold text-emerald-600 transition hover:scale-105"
          >
            Programlarımızı İnceleyin
          </a>

        </div>

      </div>
    </section>
  );
}
        