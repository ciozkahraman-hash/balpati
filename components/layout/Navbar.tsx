"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";

const navLinks = [
  { name: "Ana Sayfa", href: "#hero" },
  { name: "Hakkımızda", href: "#about" },
  { name: "Programlarımız", href: "#programs" },
  { name: "Neden Biz", href: "#why-us" },
  { name: "Veli Görüşleri", href: "#testimonials" },
  { name: "İletişim", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scroll
          ? "bg-white/85 backdrop-blur-xl shadow-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">

        <div
          className={`flex items-center justify-between transition-all duration-500 ${
            scroll ? "h-[72px]" : "h-[92px]"
          }`}
        >

          {/* Logo */}

          <a
            href="#hero"
            className="flex items-center gap-3"
          >
            <Image
              src="/images/logo.png"
              alt="Balpati"
              width={scroll ? 48 : 58}
              height={scroll ? 48 : 58}
              className="rounded-full transition-all duration-500"
            />

            <div>

              <h2 className="text-2xl font-extrabold text-slate-900">
                Balpati
              </h2>

              <p className="text-sm text-slate-500">
                Gündüz Bakımevi
              </p>

            </div>

          </a>

          {/* Desktop Menü */}

<nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((item) => (

              <a
                key={item.name}
                href={item.href}
                className="relative font-medium text-slate-700 transition hover:text-emerald-500 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-500 after:transition-all hover:after:w-full"
              >
                {item.name}
              </a>

            ))}

          </nav>

          {/* Sağ Taraf */}

<div className="hidden items-center gap-4 lg:flex">
           

            <a
              href="#contact"
              className="rounded-full bg-emerald-500 px-6 py-3 font-medium text-white transition hover:bg-emerald-600"
            >
              Bize Ulaşın
            </a>

          </div>

          {/* Mobil Buton */}

          <button
            onClick={() => setOpen(!open)}
            className="border border-slate-200 bg-white p-3 shadow-sm"
          >
            {open ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>
                {/* Mobil Menü */}

        <div
          className={`overflow-hidden transition-all duration-500 lg:hidden ${
            open ? "max-h-[600px] pb-6 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,.12)]">

            <nav className="flex flex-col gap-2">

              {navLinks.map((item) => (

                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-600"
                >
                  {item.name}
                </a>

              ))}

            </nav>

            <div className="mt-6 border-t border-slate-200 pt-6">

              <a
                href="tel:+905343084859"
                className="flex items-center justify-center gap-3 rounded-full border border-emerald-200 px-5 py-4 font-medium text-emerald-700 transition hover:bg-emerald-50"
              >
                <Phone size={18} />
                0534 308 48 59
              </a>

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 flex items-center justify-center rounded-full bg-emerald-500 px-5 py-4 font-medium text-white shadow-lg transition hover:bg-emerald-600"
              >
                Kayıt Oluştur
              </a>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}