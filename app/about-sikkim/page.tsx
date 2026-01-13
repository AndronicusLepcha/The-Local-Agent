// About Sikkim page with information and details
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import WhatsAppButton from "@/components/WhatsAppButton"

export default function AboutSikkim() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/placeholder.svg?height=800&width=1200&query=Kanchenjunga peak Sikkim snow)",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-primary/50" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">About Sikkim</h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Overview */}
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">The Land of Enchantment</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Sikkim, nestled in the Eastern Himalayas, is India's least populated state and a sanctuary of natural
              beauty. With its pristine landscapes, rich biodiversity, and vibrant cultural heritage, Sikkim stands as a
              unique destination for travelers seeking peace, adventure, and authenticity.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The state is home to the majestic Kanchenjunga, the world's third-highest peak, and is recognized as one
              of the world's 18 biodiversity hotspots.
            </p>
          </div>

          {/* Geography */}
          <div className="mb-12">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Geography & Location</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Located between latitudes 27° and 29°N, and longitudes 87° and 89°E, Sikkim covers an area of 7,096 km².
              Despite being one of the smallest states in India, it encompasses diverse terrain ranging from tropical
              plains to Alpine meadows at 8,598 meters.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="bg-secondary/30 p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">Altitude Range</h4>
                <p className="text-sm text-muted-foreground">100m to 8,598m above sea level</p>
              </div>
              <div className="bg-secondary/30 p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">Best Time to Visit</h4>
                <p className="text-sm text-muted-foreground">March-May, October-November</p>
              </div>
              <div className="bg-secondary/30 p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">Capital</h4>
                <p className="text-sm text-muted-foreground">Gangtok (1,680m elevation)</p>
              </div>
              <div className="bg-secondary/30 p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">Population</h4>
                <p className="text-sm text-muted-foreground">~610,000 (one of India's least populated)</p>
              </div>
            </div>
          </div>

          {/* Climate */}
          <div className="mb-12">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Climate & Weather</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Sikkim experiences a subtropical to alpine climate depending on altitude. The state receives significant
              rainfall, making it lush and green year-round.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { season: "Spring", months: "Mar-May", temp: "10-20°C", activity: "Trekking" },
                { season: "Summer", months: "Jun-Aug", temp: "15-25°C", activity: "Nature walks" },
                { season: "Autumn", months: "Sep-Nov", temp: "5-18°C", activity: "Festivals" },
                { season: "Winter", months: "Dec-Feb", temp: "0-10°C", activity: "Photography" },
              ].map((item, idx) => (
                <div key={idx} className="bg-secondary/30 p-4 rounded-lg">
                  <p className="font-semibold text-foreground">{item.season}</p>
                  <p className="text-sm text-muted-foreground">{item.months}</p>
                  <p className="text-sm text-muted-foreground">{item.temp}</p>
                  <p className="text-xs text-accent mt-2">{item.activity}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Culture & Heritage */}
          <div className="mb-12">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Culture & Heritage</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Sikkim is a multicultural state with harmonious coexistence of Lepcha, Bhutia, Limbu, and other
              communities. Buddhism profoundly influences the state's culture, evident in its monasteries, festivals,
              and spiritual traditions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-3">Major Festivals</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>🎪 Losar (Lunar New Year)</li>
                  <li>🏮 Saga Dawa (Buddha's Birthday)</li>
                  <li>🎭 Sikkim Kanyak Festival</li>
                  <li>🌸 Rhododendron Festival (Spring)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Sacred Sites</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>🏯 Rumtek Monastery</li>
                  <li>🕉️ Pemayangtse Monastery</li>
                  <li>⛩️ Kanyak Lake (Sacred)</li>
                  <li>🗻 Kanchenjunga Sanctuary</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Biodiversity */}
          <div className="mb-12">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Flora & Fauna</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Sikkim is home to incredible biodiversity with over 3,800 species of flowering plants, including 600+
              rhododendron varieties, and endangered species like the red panda and snow leopard.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: "Red Panda", type: "Endangered Mammal", icon: "🐾" },
                { name: "Snow Leopard", type: "Rare Predator", icon: "❄️" },
                { name: "Orchids", type: "900+ Species", icon: "🌸" },
                { name: "Rhododendrons", type: "600+ Varieties", icon: "🌺" },
              ].map((item, idx) => (
                <div key={idx} className="text-center p-4 bg-secondary/30 rounded-lg">
                  <p className="text-2xl mb-2">{item.icon}</p>
                  <p className="font-semibold text-foreground text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.type}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Practical Info */}
          <div className="bg-secondary/30 rounded-lg p-6 sm:p-8">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-6">Practical Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-3">Getting There</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>
                    <strong>By Air:</strong> Nearest airport - Bagdogra (West Bengal)
                  </li>
                  <li>
                    <strong>By Train:</strong> New Jalpaiguri Railway Station (6 hrs from Gangtok)
                  </li>
                  <li>
                    <strong>By Road:</strong> Well-connected via NH44 and other highways
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-3">Permits & Documents</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Indian citizens: Valid ID only</li>
                  <li>Foreigners: Passport + visa required</li>
                  <li>Protected Area Permits may be needed for certain areas</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
