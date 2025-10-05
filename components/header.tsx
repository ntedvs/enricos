"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet"
import { Scissors, Menu } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex md:grid md:grid-cols-3 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Scissors className="h-6 w-6 text-primary" />
          <span className="font-serif text-2xl font-semibold text-foreground">Enrico's</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 justify-self-center">
          <Link href="#services" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
            Services
          </Link>
          <Link href="#about" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
            About
          </Link>
          <Link href="#contact" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
            Contact
          </Link>
        </nav>

        <div className="hidden md:block justify-self-end">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
            <a href="tel:4126823738">Call for Appointment</a>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6 text-foreground" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle className="font-serif text-2xl text-foreground">Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-6 px-4 pt-4">
              <Link
                href="#services"
                className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors"
                onClick={() => setOpen(false)}
              >
                Services
              </Link>
              <Link
                href="#about"
                className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors"
                onClick={() => setOpen(false)}
              >
                About
              </Link>
              <Link
                href="#contact"
                className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors"
                onClick={() => setOpen(false)}
              >
                Contact
              </Link>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 mt-4" asChild>
                <a href="tel:4126823738">Call (412) 682-3738</a>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
