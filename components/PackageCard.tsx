// Reusable package card component
import Link from "next/link"

interface Package {
  id: number
  slug: string
  title: string
  duration: string
  price: string
  image: string
  highlights: string[]
}

interface PackageCardProps {
  package: Package
}

export default function PackageCard({ package: pkg }: PackageCardProps) {
  return (
    <Link href={`/packages/${pkg.slug}`}>
      <div className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-border">
        {/* Image Container */}
        <div className="relative h-48 sm:h-56 overflow-hidden bg-secondary">
          <img
            src={pkg.image || "/placeholder.svg"}
            alt={pkg.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          {/* Price Tag */}
          <div className="mb-3">
            <span className="text-2xl sm:text-3xl font-bold text-accent">{pkg.price}</span>
            <span className="text-muted-foreground text-sm ml-2">per person</span>
          </div>

          {/* Title */}
          <h3 className="text-lg sm:text-xl font-serif font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
            {pkg.title}
          </h3>

          {/* Duration */}
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
            <span>📅</span>
            <span>{pkg.duration}</span>
          </div>

          {/* Highlights */}
          <div className="space-y-2 mb-4">
            {pkg.highlights.slice(0, 2).map((highlight, idx) => (
              <p key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-accent mt-1">✓</span>
                <span className="line-clamp-1">{highlight}</span>
              </p>
            ))}
            {pkg.highlights.length > 2 && (
              <p className="text-xs text-accent font-medium">+{pkg.highlights.length - 2} more highlights</p>
            )}
          </div>

          {/* CTA Button */}
          <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-sm sm:text-base">
            View Details
          </button>
        </div>
      </div>
    </Link>
  )
}
