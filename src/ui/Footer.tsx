import { Link } from 'react-router-dom'

export function Footer() {
  const socials = [
    { label: 'Facebook', href: 'https://facebook.com', short: 'f' },
    { label: 'Instagram', href: 'https://instagram.com', short: 'in' },
    { label: 'Twitter/X', href: 'https://x.com', short: 'x' },
    { label: 'WhatsApp', href: 'https://wa.me/2340000000000', short: 'wa' },
  ]

  return (
    <footer className="border-t border-indigo-700 bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-900 text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <div className="text-base font-semibold text-white">
            Rehoboth School
          </div>
          <p className="mt-2 text-sm text-sky-100">
            A modern learning environment focused on academic excellence and
            strong character.
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold text-white">Quick Links</div>
          <div className="mt-3 grid gap-2 text-sm text-sky-100">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <Link to="/about" className="hover:text-white">
              About
            </Link>
            <Link to="/gallery" className="hover:text-white">
              Gallery
            </Link>
            <Link to="/admission" className="hover:text-white">
              Admissions
            </Link>
            <Link to="/news" className="hover:text-white">
              News
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold text-white">Contact Info</div>
          <div className="mt-3 grid gap-2 text-sm text-sky-100">
            <div>Phone: +234 000 000 0000</div>
            <div>Email: info@rehobothschool.example</div>
            <div>Address: Rehoboth School, Nigeria</div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                <span className="grid size-5 place-items-center rounded-full bg-white text-[10px] font-bold uppercase text-indigo-900">
                  {social.short}
                </span>
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-xs text-sky-100">
        © {new Date().getFullYear()} Rehoboth School. All rights reserved.
      </div>
    </footer>
  )
}

