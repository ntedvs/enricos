import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Clock } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Visit Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Call for appointment - personalized service for every client
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="border-border">
            <CardContent className="pt-6">
              <MapPin className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Location</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                3516 Fifth Avenue
                <br />
                Pittsburgh, PA 15213
              </p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <Phone className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Phone</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                (412) 682-3738
                <br />
                Appointment only
              </p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <Clock className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Hours</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Tuesday - Friday: 10:30 AM - 4:00 PM
                <br />
                Saturday: 9:00 AM - 4:00 PM
                <br />
                Monday: Closed
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <a href="tel:4126823738">Call (412) 682-3738 for Appointment</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
