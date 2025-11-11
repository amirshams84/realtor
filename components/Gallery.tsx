import Link from 'next/link'
import Image from 'next/image'

const galleryItems = [
  {
    title: "Buyer's Guide",
    href: "/buyers",
    image: "/images/gallery/gallery-1.jpeg",
    alt: "Buyer's Guide",
    description: "Everything you need to know about buying your dream home",
  },
  {
    title: "Investor's Guide",
    href: "/investors",
    image: "/images/gallery/gallery-2.jpeg",
    alt: "Investor's Guide",
    description: "Find rental properties and build your investment portfolio",
  },
  {
    title: "Seller's Guide",
    href: "/sellers",
    image: "/images/gallery/gallery-3.jpeg",
    alt: "Seller's Guide",
    description: "Expert tips to sell your home quickly and for top dollar",
  }
]

export default function Gallery() {
  return (
    <section
      id="section-6b7f321a-07ba-412f-92bb-d2175a421814"
      className="solid-section is-font-color-dark is-background-color-light"
      data-el-id="ee87d271-1520-42d7-88f2-27f85a797fa1"
    >
      <div className="gallery-component redesign">
        <div className="lp-container gallery-component__container">
          {/* Title Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 uppercase">
              Explore Our Services
            </h2>
          </div>
          
          <div className="row gallery-component__row cols-3">
            {galleryItems.map((item, index) => (
              <div key={index} className="gallery-component__col">
                <Link href={item.href} className="gallery-card block relative group">
                  <div className="gallery-card__preview relative overflow-hidden aspect-[2/3]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 30vw"
                    />
                    {/* Gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    {/* White text on bottom corner */}
                    <h3 className="absolute bottom-4 left-4 text-white text-2xl md:text-3xl font-bold z-10">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

