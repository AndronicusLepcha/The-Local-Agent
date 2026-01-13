// Dynamic package details page
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import WhatsAppButton from "@/components/WhatsAppButton"
import Link from "next/link"

const packageData: Record<string, any> = {
  "sikkim-adventure-7days": {
    title: "Sikkim Adventure - 7 Days",
    duration: "7 Days / 6 Nights",
    price: "₹24,999",
    pricePerPerson: "per person",
    overview:
      "An immersive journey through Sikkim's most iconic destinations, combining adventure, culture, and natural beauty.",
    image: "/kanyak-lake-sikkim-mountains.jpg",
    itinerary: [
      {
        day: 1,
        title: "Arrival in Gangtok",
        description:
          "Arrive at Gangtok and settle into your hotel. Evening explore the local market and local cuisine.",
        activities: ["Airport transfer", "Check-in", "Explore Gangtok"],
      },
      {
        day: 2,
        title: "Nathula Pass & Tsomgo Lake",
        description:
          "Drive to Nathula Pass (3,210m) with stunning border views. Visit Tsomgo Lake with its turquoise waters.",
        activities: ["Nathula Pass", "Tsomgo Lake", "Baba Mandir"],
      },
      {
        day: 3,
        title: "Kanyak Lake Trek",
        description: "Moderate trek to the pristine Kanyak Lake. Experience alpine meadows and mountain vistas.",
        activities: ["6-hour trek", "Alpine flowers", "Mountain photography"],
      },
      {
        day: 4,
        title: "Yuksom & Trek Preparation",
        description: "Travel to Yuksom, base for Kanchenjunga treks. Acclimatize and prepare for the trek ahead.",
        activities: ["Yuksom village tour", "Local interaction", "Trek briefing"],
      },
      {
        day: 5,
        title: "Yamthang Valley",
        description: "Visit Yamthang Valley with its rhododendron forests and pristine landscapes.",
        activities: ["Valley trek", "Yak safari", "Local homestay experience"],
      },
      {
        day: 6,
        title: "Pelling & Monasteries",
        description: "Visit Pemayangtse and Sangachoeling monasteries. Explore Pelling's panoramic views.",
        activities: ["Monastery visits", "Meditation session", "Sunset viewpoint"],
      },
      {
        day: 7,
        title: "Return to Gangtok & Departure",
        description: "Return to Gangtok with memories and final shopping. Depart with unforgettable experiences.",
        activities: ["Shopping", "Departure", "Farewells"],
      },
    ],
    highlights: [
      "Trek to Kanyak Lake at 4,200m altitude",
      "Visit sacred Nathula Pass with India-China border views",
      "Experience traditional Sikkimese culture and cuisine",
      "Yak safari in Yamthang Valley",
      "Meditation sessions at ancient monasteries",
    ],
    included: [
      "Accommodation in 3-star hotels",
      "Daily breakfast and dinner",
      "All ground transportation",
      "Professional trek guide",
      "Basic travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Visa & travel permits",
      "Personal expenses",
      "Adventure activities insurance",
      "Tips and gratuities",
    ],
  },
  "eastern-sikkim-escape": {
    title: "Eastern Sikkim Escape - 5 Days",
    duration: "5 Days / 4 Nights",
    price: "₹18,999",
    pricePerPerson: "per person",
    overview: "Discover the vibrant eastern district of Sikkim with its cultural richness, lakes, and mountain views.",
    image: "/tsomgo-lake-sikkim.jpg",
    itinerary: [
      { day: 1, title: "Gangtok Arrival", description: "Settle in and explore the capital city.", activities: [] },
      {
        day: 2,
        title: "Tsomgo Lake & Nathula",
        description: "Visit glacier-fed lakes and border pass.",
        activities: [],
      },
      {
        day: 3,
        title: "Baba Mandir & Local Culture",
        description: "Experience local traditions and cuisine.",
        activities: [],
      },
      { day: 4, title: "Gangtok Exploration", description: "Visit monasteries and markets.", activities: [] },
      { day: 5, title: "Departure", description: "Safe return with cherished memories.", activities: [] },
    ],
    highlights: [
      "Tsomgo Lake with surrounding peaks",
      "Nathula Pass experience",
      "Local Sikkimese hospitality",
      "Traditional cuisine tasting",
    ],
    included: ["Accommodation", "Meals", "Transport", "Guide"],
    notIncluded: ["Flights", "Insurance", "Personal expenses"],
  },
  "west-sikkim-trek": {
    title: "West Sikkim Trek - 6 Days",
    duration: "6 Days / 5 Nights",
    price: "₹22,999",
    pricePerPerson: "per person",
    overview: "Trek through pristine valleys and rhododendron forests in West Sikkim.",
    image: "/misty-mountains-forest-sikkim.jpg",
    itinerary: [
      { day: 1, title: "Yuksom Arrival", description: "Base camp for the trek adventure.", activities: [] },
      { day: 2, title: "Trekking Day", description: "Beautiful trails through forests.", activities: [] },
      { day: 3, title: "High Altitude Trek", description: "Alpine meadows and mountain views.", activities: [] },
      { day: 4, title: "Summit Experience", description: "Witness panoramic vistas.", activities: [] },
      { day: 5, title: "Descent", description: "Trek back with accomplishment.", activities: [] },
      { day: 6, title: "Departure", description: "Return refreshed and renewed.", activities: [] },
    ],
    highlights: ["Alpine forests", "Mountain peaks", "Valley views", "Wildlife spotting"],
    included: ["Accommodation", "Meals", "Transport", "Professional guide"],
    notIncluded: ["Flights", "Permits", "Insurance"],
  },
  "north-sikkim-explorer": {
    title: "North Sikkim Explorer - 8 Days",
    duration: "8 Days / 7 Nights",
    price: "₹28,999",
    pricePerPerson: "per person",
    overview: "Explore the remote and pristine landscapes of North Sikkim.",
    image: "/yumthang-valley-hot-springs-sikkim.jpg",
    itinerary: [
      { day: 1, title: "Mangan Arrival", description: "Gateway to North Sikkim.", activities: [] },
      { day: 2, title: "Yumthang Valley", description: "Hot springs and rhododendrons.", activities: [] },
      { day: 3, title: "Zero Point", description: "Highest accessible point.", activities: [] },
      { day: 4, title: "Gurudongmar Lake", description: "Sacred glacial lake.", activities: [] },
      { day: 5, title: "Local Exploration", description: "Villages and culture.", activities: [] },
      { day: 6, title: "Nature immersion", description: "Scenic hikes and photography.", activities: [] },
      { day: 7, title: "Return Journey", description: "Descend to base.", activities: [] },
      { day: 8, title: "Departure", description: "End of adventure.", activities: [] },
    ],
    highlights: ["Gurudongmar Lake", "Yumthang Valley", "Zero Point", "Hot springs"],
    included: ["Accommodation", "Meals", "Transport", "Guide"],
    notIncluded: ["Flights", "Permits", "Insurance"],
  },
  "spiritual-sikkim": {
    title: "Spiritual Sikkim - 5 Days",
    duration: "5 Days / 4 Nights",
    price: "₹19,999",
    pricePerPerson: "per person",
    overview: "Journey through Sikkim's sacred monasteries and spiritual traditions.",
    image: "/monasteries-sikkim-kanchandzonga.jpg",
    itinerary: [
      { day: 1, title: "Gangtok Arrival", description: "Settle into peaceful surroundings.", activities: [] },
      { day: 2, title: "Rumtek Monastery", description: "Grand Buddhist monastery.", activities: [] },
      { day: 3, title: "Pemayangtse Monastery", description: "Ancient spiritual site.", activities: [] },
      { day: 4, title: "Meditation & Retreat", description: "Spiritual practices and reflection.", activities: [] },
      { day: 5, title: "Departure with Blessings", description: "Return transformed.", activities: [] },
    ],
    highlights: ["Rumtek Monastery", "Pemayangtse", "Meditation sessions", "Buddhist culture"],
    included: ["Accommodation", "Meals", "Transport", "Guide"],
    notIncluded: ["Flights", "Insurance", "Personal expenses"],
  },
  "family-sikkim-getaway": {
    title: "Family Sikkim Getaway - 4 Days",
    duration: "4 Days / 3 Nights",
    price: "₹15,999",
    pricePerPerson: "per person",
    overview: "Perfect family vacation with easy-going itinerary and fun activities.",
    image: "/family-friendly-sikkim-nature.jpg",
    itinerary: [
      { day: 1, title: "Gangtok Arrival", description: "Family check-in and settling.", activities: [] },
      { day: 2, title: "Tsomgo Lake", description: "Easy family outing and picnic.", activities: [] },
      { day: 3, title: "Gangtok Market & Culture", description: "Shopping and local cuisine.", activities: [] },
      { day: 4, title: "Departure", description: "Family returns with memories.", activities: [] },
    ],
    highlights: ["Tsomgo Lake", "Gangtok city tour", "Local markets", "Family-friendly activities"],
    included: ["Accommodation", "Meals", "Transport", "Guide"],
    notIncluded: ["Flights", "Insurance", "Personal expenses"],
  },
}

export async function generateStaticParams() {
  return Object.keys(packageData).map((slug) => ({
    slug,
  }))
}

interface Props {
  params: {
    slug: string
  }
}

export default function PackageDetails({ params }: Props) {
  const pkg = packageData[params.slug]

  if (!pkg) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Package Not Found</h1>
          <Link href="/packages" className="text-accent hover:underline">
            Back to Packages
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Image Section */}
      <section className="relative h-64 sm:h-96 w-full overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${pkg.image})` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/packages" className="hover:text-foreground transition-colors">
              Packages
            </Link>
            <span>/</span>
            <span>{pkg.title}</span>
          </div>

          {/* Header Card */}
          <div className="bg-card rounded-lg shadow-lg p-6 sm:p-8 mb-8">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">{pkg.title}</h1>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mb-6">
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-xl font-semibold text-foreground">{pkg.duration}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="text-xl font-semibold text-accent">
                  {pkg.price}
                  <span className="text-sm text-muted-foreground ml-2">{pkg.pricePerPerson}</span>
                </p>
              </div>
            </div>
            <p className="text-foreground text-lg leading-relaxed">{pkg.overview}</p>
          </div>

          {/* Highlights */}
          <div className="mb-8">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Highlights</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {pkg.highlights.map((highlight: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-accent mt-1">✓</span>
                  <span className="text-foreground leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Itinerary */}
          <div className="mb-8">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Itinerary</h2>
            <div className="space-y-4">
              {pkg.itinerary.map((item: any, idx: number) => (
                <div key={idx} className="border-l-2 border-accent pl-4 pb-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    Day {item.day}: {item.title}
                  </h3>
                  <p className="text-muted-foreground mt-1 leading-relaxed">{item.description}</p>
                  {item.activities && item.activities.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {item.activities.map((activity: string, aidx: number) => (
                        <span key={aidx} className="text-sm bg-secondary/50 text-foreground px-3 py-1 rounded">
                          {activity}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Included & Not Included */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Package Includes</h3>
              <ul className="space-y-2">
                {pkg.included.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-foreground">
                    <span className="text-accent mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Not Included</h3>
              <ul className="space-y-2">
                {pkg.notIncluded.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 sm:p-8 text-center">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-2">Ready to Book?</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Get in touch with our team via WhatsApp for booking, queries, and customizations
            </p>
            <a
              href={`https://wa.me/919876543210?text=Hi! I'm interested in the ${pkg.title} package. Can you provide more details?`}
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
