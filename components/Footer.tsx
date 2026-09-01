import { Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink-deep py-12 text-white/70">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-xl font-extrabold text-white">
              JMG <span className="spray-gradient-text">POWER WASHING</span>
            </p>
            <p className="mt-2 max-w-xs text-sm">
              Veteran-owned exterior cleaning for homeowners and businesses
              who take pride in their property.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <a
              href="tel:+15407103607"
              className="flex items-center gap-2 hover:text-cyan transition-colors"
            >
              <Phone className="h-4 w-4" />
              (540) 710-3607
            </a>
            <a
              href="mailto:jmgpowerwashingservices@gmail.com"
              className="flex items-center gap-2 hover:text-cyan transition-colors"
            >
              <Mail className="h-4 w-4" />
              jmgpowerwashingservices@gmail.com
            </a>
          </div>

          <nav className="flex flex-col gap-2 text-sm">
            <a href="#services" className="hover:text-cyan transition-colors">
              Services
            </a>
            <a href="#area" className="hover:text-cyan transition-colors">
              Service Area
            </a>
            <a href="#faq" className="hover:text-cyan transition-colors">
              FAQ
            </a>
            <a href="#estimate" className="hover:text-cyan transition-colors">
              Get an Estimate
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} JMG Power Washing Services LLC.
            All rights reserved.
          </p>
          <a href="/admin" className="hover:text-cyan transition-colors">
            Admin Sign In
          </a>
        </div>
      </div>
    </footer>
  );
}
