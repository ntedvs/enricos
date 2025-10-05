export function About() {
  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">Welcome to Enrico's</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Enrico's is unique in a way that is distinctive to a male clientele.</p>
              <p>
                Growing up in Pittsburgh I have seen many styles and trends come and go. Experiencing all of these I
                have been able to fine tune all my cuts and styles with precision. A majority of my clientele have been
                with me for many years.
              </p>
              <p>
                Having a smaller shop I am allowed the opportunity to take time equally with all my clients to
                understand exactly what they want. My shop has a quiet, relaxing and up close and personal atmosphere.
              </p>
              <p className="font-medium text-foreground">
                Learn about{" "}
                <a href="http://www.shearfuzion.com" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                  ShearFuzion
                </a>
                , the revolutionary new combination shears and comb that I have developed.
              </p>
            </div>
          </div>

          <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
            <img
              src="/professional-barbershop-interior-oakland-pittsburg.jpg"
              alt="Enrico's barbershop interior"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
