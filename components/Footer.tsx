// Footer component with links and info
import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">About Sikkim Travels</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Your gateway to authentic Sikkim experiences. We specialize in sustainable, personalized travel to the
              Eastern Himalayas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/about-sikkim"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  About Sikkim
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="https://wa.me/919876543210" className="hover:text-primary-foreground transition-colors">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:info@sikkimtourism.com" className="hover:text-primary-foreground transition-colors">
                  Email
                </a>
              </li>
              <li>Gangtok, Sikkim 737001</li>
              <li>24/7 Support Available</li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4 text-lg">
              <a href="#" className="hover:text-accent transition-colors" aria-label="Facebook">
                f
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Instagram">
                📷
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Twitter">
                𝕏
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="YouTube">
                ▶️
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
          <p>&copy; {currentYear} Sikkim Travels. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
