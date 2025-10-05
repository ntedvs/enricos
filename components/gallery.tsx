export function Gallery() {
  const images = [
    { query: "professional mens haircut classic style", alt: "Classic mens haircut" },
    { query: "barber giving hot towel shave", alt: "Hot towel shave service" },
    { query: "styled beard trim grooming", alt: "Beard grooming service" },
    { query: "modern fade haircut barbershop", alt: "Modern fade haircut" },
    { query: "vintage barbershop tools scissors", alt: "Professional barber tools" },
    { query: "barbershop chair and mirror", alt: "Barbershop station" },
  ]

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Our Work</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            See the quality and precision that goes into every cut
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div key={index} className="relative h-80 rounded-lg overflow-hidden group">
              <img
                src={`/.jpg?height=400&width=400&query=${image.query}`}
                alt={image.alt}
                className="object-cover w-full h-full transition-transform group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
