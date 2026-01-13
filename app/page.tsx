// Home page - Hero with featured packages and CTA
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import PackageCard from "@/components/PackageCard"
import WhatsAppButton from "@/components/WhatsAppButton"
import Link from "next/link"

const packages = [
  {
    id: 1,
    slug: "sikkim-adventure-7days",
    title: "Sikkim Adventure",
    duration: "7 Days",
    price: "₹24,999",
    image: "/mountain-landscape-sikkim-snow-peaks.jpg",
    highlights: ["Kanyak Lake Trek", "Nathula Pass", "Gangtok City Tour"],
  },
  {
    id: 2,
    slug: "eastern-sikkim-escape",
    title: "Eastern Sikkim Escape",
    duration: "5 Days",
    price: "₹18,999",
    image: "/green-valley-tea-gardens-sikkim.jpg",
    highlights: ["Tsomgo Lake", "Baba Mandir", "Local Culture"],
  },
  {
    id: 3,
    slug: "west-sikkim-trek",
    title: "West Sikkim Trek",
    duration: "6 Days",
    price: "₹22,999",
    image: "/misty-mountains-forest-sikkim-wildlife.jpg",
    highlights: ["Kanyak Lake", "Yamthang Valley", "Pangolakha", "Yak Safari"],
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/placeholder.svg?height=1000&width=1200&query=Kanyakumari Sikkim mountains sunrise)",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-primary/40" />
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-4 leading-tight">
            Discover <span className="text-accent">Sikkim</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed">
            Experience the mystical beauty of the Himalayas. WhatsApp us for personalized itineraries and instant
            support.
          </p>
          <Link
            href="/packages"
            className="inline-block bg-accent text-primary px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Explore Packages
          </Link>
        </div>
      </section>

      {/* Featured Packages Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-3 text-center">
            Featured Experiences
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Handpicked journeys through Sikkim's most breathtaking landscapes
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} package={pkg} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/packages"
              className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/10 transition-colors"
            >
              View All Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Why Sikkim Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-12 text-center">
            Why Choose Sikkim?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Pristine Nature", icon: "🏔️", desc: "Untouched landscapes and sacred mountains" },
              { title: "Biodiversity", icon: "🦜", desc: "Rare species and endemic wildlife" },
              { title: "Rich Culture", icon: "🏯", desc: "Monasteries and cultural traditions" },
              { title: "Adventure", icon: "⛰️", desc: "Trekking and thrilling experiences" },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">Ready for Your Journey?</h2>
          <p className="text-lg mb-8 opacity-90 leading-relaxed">
            Start planning your Sikkim adventure today. Message us on WhatsApp for instant support and custom packages.
          </p>
          <a
            href="https://wa.me/919876543210?text=Hi! I'm interested in Sikkim packages. Can you help me plan?"
            className="inline-block bg-accent text-primary px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
