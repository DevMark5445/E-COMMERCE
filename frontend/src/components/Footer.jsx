import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const footerLinks = [
  { label: "Shop", to: "/shop" },
  { label: "Cart", to: "/cart" },
  { label: "Wishlist", to: "/wishlist" },
  { label: "My Account", to: "/account" },
];

const paymentMethods = [
  { label: "Visa", image: "/images/payments/visa.png" },
  { label: "Mastercard", image: "/images/payments/mastercard.png" },
  { label: "M-Pesa", image: "/images/payments/mpesa.png" },
  { label: "Airtel Money", image: "/images/payments/airtel.png" },
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { label: "Twitter", href: "https://twitter.com", icon: FaXTwitter },
  { label: "LinkedIn", href: "https://linkedin.com", icon: FaLinkedinIn },
];

export default function Footer() {
  return (
    <footer className="bg-[#071a3a] text-slate-200">
      <div className="mx-auto grid w-full max-w-screen-xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#f7941d] text-[#071a3a]">
              <span className="text-xl font-black">NG</span>
            </span>
            <span className="leading-tight">
              <span className="block text-xl font-extrabold text-white">NGUYA'S</span>
              <span className="block text-sm font-bold text-[#f7941d]">Hardware</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            Quality building materials, tools, and hardware delivered across the
            Kenya.
          </p>

          <div className="mt-5 space-y-3 text-sm">
            <a
              href="https://maps.google.com/?q=Kinshasa,Congo"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 transition-colors hover:text-[#f7941d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
            >
              <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#f7941d]" />
              <span>Nairobi, Kenya</span>
            </a>
            <a
              href="tel:+254700000000"
              className="flex items-center gap-3 transition-colors hover:text-[#f7941d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
            >
              <Phone aria-hidden="true" className="h-5 w-5 text-[#f7941d]" />
              <span>+254 700 000 000</span>
            </a>
            <a
              href="mailto:support@nguyashardware.com"
              className="flex items-center gap-3 transition-colors hover:text-[#f7941d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5 text-[#f7941d]" />
              <span>support@nguyashardware.com</span>
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">Quick Links</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {footerLinks.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="inline-flex items-center gap-1 transition-all duration-200 hover:translate-x-1 hover:text-[#f7941d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">Follow Us</h2>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            Stay connected for offers, product updates, and project inspiration.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Follow BuildRight Hardware on ${label}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-all duration-200 hover:-translate-y-1 hover:border-[#f7941d] hover:bg-[#f7941d] hover:text-[#071a3a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7941d]"
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">We Accept</h2>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            Secure and convenient payment options for every order.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {paymentMethods.map(({ label, image }) => (
              <div
                key={label}
                className="flex h-12 items-center justify-center rounded-lg border border-white/15 bg-white px-3"
              >
                <img
                  src={image}
                  alt={`${label} logo`}
                  width={120}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-screen-xl flex-col gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} NGUYA'S Hardware. All rights reserved.</p>
          <p>Serving customers in the Nairobi, Kenya.</p>
        </div>
      </div>
    </footer>
  );
}
