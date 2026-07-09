
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  Star,
  BookOpen,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#F8FFF8] via-white to-[#FFF7EF]"
    >
      {/* Blur Background */}

      <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-emerald-200/40 blur-[120px]" />

      <div className="absolute -right-20 top-0 h-[450px] w-[450px] rounded-full bg-orange-200/40 blur-[140px]" />

      {/* Dots */}

      <div className="absolute left-8 top-28 hidden lg:grid grid-cols-6 gap-3 opacity-30">

        {Array.from({ length: 36 }).map((_, i) => (
          <div
            key={i}
            className="h-2 w-2 rounded-full bg-emerald-500"
          />
        ))}

      </div>

      <div className="container-custom relative z-10">

        <div className="grid min-h-screen items-center gap-20 py-32 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-5 py-3 text-sm font-semibold text-emerald-700">

              <Sparkles size={16} />

              Gölhisar'ın Sevgi Dolu Gündüz Bakımevi

            </span>

            <h1 className="mt-8 text-5xl font-black leading-[1.05] tracking-tight text-slate-900 lg:text-7xl">

              Çocuğunuzun

              <br />

              <span className="text-emerald-600">
                Geleceğine
              </span>

              <br />

              Güvenle İlk Adım

            </h1>

            <p className="mt-8 max-w-xl text-xl leading-9 text-slate-600">

              Balpati Gündüz Bakımevi'nde çocuklarımız;
              güvenli, sevgi dolu ve modern eğitim ortamında
              İngilizce, Satranç ve Robotik Kodlama eğitimleriyle
              geleceğe hazırlanır.

            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <a
                href="#contact"
                className="flex items-center gap-3 rounded-full bg-emerald-500 px-9 py-5 text-lg font-semibold text-white transition hover:scale-105 hover:bg-emerald-600"
              >
                Kreşimizi Keşfet

                <ArrowRight size={22} />

              </a>

              <a
                href="tel:+905343084859"
                className="flex items-center gap-3 rounded-full border-2 border-emerald-500 px-9 py-5 text-lg font-semibold text-emerald-600 transition hover:bg-emerald-500 hover:text-white"
              >
                <Phone size={22} />

                0534 308 48 59

              </a>

            </div>
                        {/* Avantaj Kartları */}

            <div className="mt-14 grid gap-5 md:grid-cols-3">

              <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-2">

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">

                  <ShieldCheck
                    size={28}
                    className="text-emerald-600"
                  />

                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  Güvenli Ortam
                </h3>

                <p className="mt-2 leading-7 text-slate-600">
                  Hijyenik sınıflar, güvenli oyun alanları ve sevgi dolu eğitim.
                </p>

              </div>

              <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-2">

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100">

                  <GraduationCap
                    size={28}
                    className="text-orange-500"
                  />

                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  Modern Eğitim
                </h3>

                <p className="mt-2 leading-7 text-slate-600">
                  İngilizce, Robotik Kodlama ve Satranç eğitimleri.
                </p>

              </div>

              <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-2">

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100">

                  <HeartHandshake
                    size={28}
                    className="text-pink-500"
                  />

                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  Bireysel İlgi
                </h3>

                <p className="mt-2 leading-7 text-slate-600">
                  Her çocuğun gelişimini yakından takip ediyoruz.
                </p>

              </div>

            </div>

          </div>

          {/* Sağ Taraf */}

          <div className="relative">

            <div className="absolute -left-12 top-10 h-72 w-72 rounded-full bg-emerald-200/30 blur-[120px]" />

            <div className="absolute -right-10 bottom-10 h-72 w-72 rounded-full bg-orange-200/30 blur-[120px]" />

            <div className="relative overflow-hidden rounded-[48px] bg-white p-3 shadow-[0_40px_80px_rgba(0,0,0,0.15)]">
                              <img
  src="/images/hero.webp"
  alt="Balpati Gündüz Bakımevi"
  className="h-[720px] w-full rounded-[40px] object-cover"
/>

              {/* Sağ Üst Rozet */}

              <div className="absolute right-8 top-8 rounded-3xl border border-white/60 bg-white/90 px-6 py-4 shadow-xl backdrop-blur">

                <div className="flex items-center gap-2">

                  <Star
                    className="fill-yellow-400 text-yellow-400"
                    size={18}
                  />

                  <span className="font-semibold text-slate-800">
                    Sevgi • Güven • Eğitim
                  </span>

                </div>

              </div>

              {/* Sol Alt Bilgi Kartı */}

              <div className="absolute bottom-8 left-8 max-w-xs rounded-[28px] border border-white/70 bg-white/95 p-7 shadow-2xl backdrop-blur">

                <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
                  Eğitim Programlarımız
                </p>

                <h3 className="mt-4 text-2xl font-bold leading-snug text-slate-900">

                  İngilizce

                  <br />

                  Robotik Kodlama

                  <br />

                  Satranç Eğitimi

                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  Çocuklarımızın bilişsel, sosyal ve dil gelişimini destekleyen
                  özel eğitim içerikleri sunuyoruz.
                </p>

              </div>
                           

            </div>

          </div>

        </div>

        </div>
            {/* Alt Dalga */}

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="h-[90px] w-full"
        >
          <path
            fill="#ffffff"
            d="M0,64L80,74.7C160,85,320,107,480,112C640,117,800,107,960,90.7C1120,75,1280,53,1360,42.7L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
          />
        </svg>
      </div>

    </section>
  );
}