import {
  Languages,
  Bot,
  Crown,
  Palette,
  Music4,
  Puzzle,
} from "lucide-react";

const programs = [
  {
    icon: Languages,
    title: "İngilizce Eğitimi",
    description:
      "Çocuklarımızın erken yaşta yabancı dil becerilerini geliştiren eğlenceli aktiviteler.",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: Bot,
    title: "Robotik Kodlama",
    description:
      "Problem çözme ve analitik düşünme becerilerini destekleyen uygulamalar.",
    color: "bg-sky-100 text-sky-600",
  },
  {
    icon: Crown,
    title: "Satranç Eğitimi",
    description:
      "Dikkat, sabır ve stratejik düşünme becerilerini geliştiren eğitimler.",
    color: "bg-orange-100 text-orange-500",
  },
  {
    icon: Palette,
    title: "Sanat Etkinlikleri",
    description:
      "Hayal gücünü geliştiren boyama, el işi ve yaratıcı çalışmalar.",
    color: "bg-pink-100 text-pink-500",
  },
  {
    icon: Music4,
    title: "Müzik Etkinlikleri",
    description:
      "Ritim, şarkılar ve eğlenceli aktivitelerle müzik sevgisini artırıyoruz.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Puzzle,
    title: "Zeka Oyunları",
    description:
      "Çocuklarımızın dikkat ve düşünme becerilerini geliştiren oyunlar.",
    color: "bg-yellow-100 text-yellow-600",
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      className="py-28 bg-white"
    >
      <div className="container-custom">

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold text-orange-600">
            PROGRAMLARIMIZ
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Çocuklarımız İçin Özel Eğitim Programları
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Oyun temelli öğrenme yaklaşımımızla çocuklarımızın zihinsel,
            sosyal ve duygusal gelişimini destekleyen eğitim programları sunuyoruz.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                      {programs.map((program, index) => {
            const Icon = program.icon;

            return (
              <div
                key={index}
                className="group rounded-[32px] border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${program.color}`}
                >
                  <Icon size={32} />
                </div>

                <h3 className="text-2xl font-bold text-slate-900">
                  {program.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  {program.description}
                </p>

                <div className="mt-8 h-1 w-0 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
              </div>
            );
          })}
        </div>

        {/* Eğitim Yaklaşımımız */}

        <div className="mt-20 rounded-[36px] bg-gradient-to-r from-orange-500 to-amber-500 p-10 text-center text-white shadow-xl">

          <h3 className="text-3xl font-bold">
            Oyun Oynarken Öğreniyoruz
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-orange-50">
            Eğitim programlarımız çocukların yaş ve gelişim düzeylerine uygun
            olarak hazırlanmıştır. Eğlenerek öğrenme yaklaşımı sayesinde
            çocuklarımız hem sosyal hem de bilişsel becerilerini güvenli bir
            ortamda geliştirir.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <span className="rounded-full bg-white/20 px-5 py-3">
              🇬🇧 İngilizce
            </span>

            <span className="rounded-full bg-white/20 px-5 py-3">
              🤖 Robotik Kodlama
            </span>

            <span className="rounded-full bg-white/20 px-5 py-3">
              ♟️ Satranç
            </span>

            <span className="rounded-full bg-white/20 px-5 py-3">
              🎨 Sanat
            </span>

            <span className="rounded-full bg-white/20 px-5 py-3">
              🎵 Müzik
            </span>

            <span className="rounded-full bg-white/20 px-5 py-3">
              🧩 Zeka Oyunları
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}
        