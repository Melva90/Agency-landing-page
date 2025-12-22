import Image from "next/image";
import Link from "next/link";
import ClientMarquee from "./ClientMarquee";

export default function Footer() {
  return (
    <footer className="font-host relative w-full text-(--color-light-5) bg-linear-to-b from-(--color-dark-1) to-(--color-dark-2) pt-20 pb-12 overflow-hidden min-h-[screen]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-20 z-10 relative">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Image
              src="/assets/Ncgm-logo.png"
              alt="NC Global Media"
              width={32}
              height={32}
            />
            <h3 className="font-semibold text-lg">NC Global Media</h3>
          </div>
          <p className="text-(--color-light-9) text-sm leading-relaxed max-w-xs">
            Building visibility and trust for the next-gen digital brands.
          </p>
        </div>
        <div className="lg:ml-3">
          <div className="flex items-center gap-2 mb-6 lg:mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-(--color-light-5) font-medium text-base">
              Navigation
            </span>
          </div>
          <ul className="space-y-2 text-(--color-light-5) text-sm">
            <li>
              <Link href="/" className="transition-colors">
                Home
              </Link>
            </li>
            <li>
              <a
                href="#our-services"
                className="transition-colors"
              >
                Services
              </a>
            </li>

            <li>
              <Link href="/about-us" className="transition-colors">
                About
              </Link>
            </li>
            <li>
              <a
                href="https://ncblockfiesta.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors"
              >
                Events
              </a>
            </li>
            <li>
              <Link href="/contact-us" className="transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-6 lg:mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-(--color-light-5) font-medium text-base">
              Insights
            </span>
          </div>
          <ul className="space-y-2 text-(--color-light-5) text-sm">
            <li>
              <Link href="/404" className="transition-colors">
                Blogs
              </Link>
            </li>
            <li>
              <Link href="/404" className="transition-colors">
                Case Studies
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-6 lg:mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-(--color-light-5) font-medium text-base">
              Socials
            </span>
          </div>
          <ul className="space-y-2 text-(--color-light-5) text-sm">
            <li>
              <a
                href="https://x.com/NC_GlobalMedia"
                target="_blank"
                rel="noreferrer"
              >
                X
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/search/results/all/?keywords=nc%20global%20media"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a href="/404">Facebook</a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/nc_global_media_"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-6 lg:mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-(--color-light-5) font-medium text-base">
              Contact
            </span>
          </div>
          <ul className="space-y-2 text-(--color-light-5) text-sm">
            <li>
              <a href="tel:+918754587656">+91 87545 87656</a>
            </li>
            <li>
              <a href="mailto:info@ncglobalmedia.com">
                info@ncglobalmedia.com
              </a>
            </li>
            <li>
              NC Global Media, FZCO Dubai Silicon Oasis, DDP, Building A2, Dubai,
              UAE
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800/50 relative z-10 mb-8" />

      <ClientMarquee />

      <div className="relative z-10 mt-80 flex flex-col md:flex-row items-center justify-between text-sm lg:text-base text-(--color-light-9) px-24">
        <p>© 2025 - Copyright</p>
        <p>© 2025 NC GLOBAL MEDIA All Rights Reserved</p>
        <Link href="/privacy-policy">Privacy Policy</Link>
      </div>
    </footer>
  );
}
