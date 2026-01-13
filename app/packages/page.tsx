// All packages page
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import PackageCard from "@/components/PackageCard"
import WhatsAppButton from "@/components/WhatsAppButton"

const allPackages = [
  {
    id: 1,
    slug: "sikkim-adventure-7days",
    title: "Sikkim Adventure",
    duration: "7 Days",
    price: "₹24,999",
    image: "/mountain-landscape-sikkim.jpg",
    highlights: ["Kanyak Lake Trek", "Nathula Pass", "Gangtok City Tour"],
  },
  {
    id: 2,
    slug: "eastern-sikkim-escape",
    title: "Eastern Sikkim Escape",
    duration: "5 Days",
    price: "₹18,999",
    image: "/green-valley-sikkim.jpg",
    highlights: ["Tsomgo Lake", "Baba Mandir", "Local Culture"],
  },
  {
    id: 3,
    slug: "west-sikkim-trek",
    title: "West Sikkim Trek",
    duration: "6 Days",
    price: "₹22,999",
    image: "/misty-mountains-forest-sikkim.jpg",
    highlights: ["Kanyak Lake", "Yamthang Valley", "Pangolakha"],
  },
  {
    id: 4,
    slug: "north-sikkim-explorer",
    title: "North Sikkim Explorer",
    duration: "8 Days",
    price: "₹28,999",
    image: "/yumthang-valley-hot-springs-sikkim.jpg",
    highlights: ["Yumthang Valley", "Zero Point", "Gurudongmar Lake"],
  },
  {
    id: 5,
    slug: "spiritual-sikkim",
    title: "Spiritual Sikkim",
    duration: "5 Days",
    price: "₹19,999",
    image: "/monasteries-sikkim-kanchandzonga.jpg",
    highlights: ["Rumtek Monastery", "Pemayangtse", "Spiritual Retreats"],
  },
  {
    id: 6,
    slug: "family-sikkim-getaway",
    title: "Family Getaway",
    duration: "4 Days",
    price: "₹15,999",
    image: "/family-friendly-sikkim-nature.jpg",
    highlights: ["Tsomgo Lake", "Gangtok Market", "Local Cuisine"],
  },
]

export default function Packages() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-secondary/30 border-b border-border">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">All Packages</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Explore our complete collection of curated Sikkim travel experiences
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPackages.map((pkg) => (
              <PackageCard key={pkg.id} package={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-4">Need a Custom Package?</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            All our packages can be customized based on your preferences and budget. Connect with our team via WhatsApp
            for personalized itineraries.
          </p>
          <a
            href="https://wa.me/919876543210?text=I'd like to customize a Sikkim package"
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Get Custom Quote
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
