import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MapPin,
  Clock3,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">

      <div className="container-custom py-20">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}

          <div>

            <div className="flex items-center gap-4">

              <Image
                src="/images/logo.png"
                alt="Balpati"
                width={60}
                height={60}
              />

              <div>

                <h3 className="text-2xl font-bold">
                  Balpati
                </h3>

                <p className="text-sm text-slate-400">
                  Gündüz Bakımevi
                </p>

              </div>

            </div>

            <p className="mt-6 leading-8 text-slate-300">

              Sevgi, güven ve modern eğitim anlayışıyla
              çocuklarımızın gelişimini destekleyen
              sıcak bir eğitim ortamı sunuyoruz.

            </p>

          </div>

          {/* Menü */}

          <div>

            <h3 className="text-xl font-bold">
              Hızlı Menü
            </h3>

            <div className="mt-6 flex flex-col gap-4">

              <Link href="#hero" className="text-slate-300 hover:text-emerald-400">
                Ana Sayfa
              </Link>

              <Link href="#about" className="text-slate-300 hover:text-emerald-400">
                Hakkımızda
              </Link>

              <Link href="#programs" className="text-slate-300 hover:text-emerald-400">
                Programlarımız
              </Link>

              <Link href="#why-us" className="text-slate-300 hover:text-emerald-400">
                Neden Balpati
              </Link>

              <Link href="#contact" className="text-slate-300 hover:text-emerald-400">
                İletişim
              </Link>

            </div>

          </div>
                    {/* İletişim */}

          <div>

            <h3 className="text-xl font-bold">
              İletişim
            </h3>

            <div className="mt-6 space-y-5">

              <div className="flex items-start gap-3">

                <Phone
                  size={20}
                  className="mt-1 text-emerald-400"
                />

                <a
                  href="tel:+905343084859"
                  className="text-slate-300 transition hover:text-emerald-400"
                >
                  0534 308 48 59
                </a>

              </div>

              <div className="flex items-start gap-3">

                <MapPin
                  size={20}
                  className="mt-1 text-emerald-400"
                />

                <p className="leading-7 text-slate-300">
                  Fatih Mahallesi <br />
                  117. Sokak No:18 <br />
                  Gölhisar / Burdur
                </p>

              </div>

            </div>

          </div>

          {/* Çalışma Saatleri */}

          <div>

            <h3 className="text-xl font-bold">
              Çalışma Saatleri
            </h3>

            <div className="mt-6 flex items-start gap-3">

              <Clock3
                size={20}
                className="mt-1 text-emerald-400"
              />

              <div>

                <p className="text-slate-300">
                  Pazartesi - Cuma
                </p>

                <p className="mt-1 font-semibold text-white">
                  08:00 - 18:00
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Alt Çizgi */}

        <div className="mt-16 border-t border-slate-800 pt-8">

          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">

            <p className="text-sm text-slate-400">
              © 2025 Balpati Gündüz Bakımevi. Tüm hakları saklıdır.
            </p>

            <p className="text-sm text-slate-500">
              Sevgi • Güven • Eğitim
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}