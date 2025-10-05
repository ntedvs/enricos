import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Scissors, Sparkles, Radar as Razor, Droplet } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "Just a Cut",
    description: "Precision haircut tailored to your style",
    price: "$30.00",
  },
  {
    icon: Droplet,
    title: "Wash and Cut",
    description: "Complete service with wash and precision cut",
    price: "$34.00",
  },
  {
    icon: Razor,
    title: "Razor Cut",
    description: "Classic razor cutting technique for refined style",
    price: "$38.00",
  },
  {
    icon: Sparkles,
    title: "Long Hair",
    description: "Specialized service for longer hair styles",
    price: "$42.00",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Services & Prices</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Call (412) 682-3738 for appointment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card key={service.title} className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl font-serif text-foreground">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">{service.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
