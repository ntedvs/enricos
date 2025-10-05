import { Scissors } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Scissors className="h-6 w-6" />
            <span className="font-serif text-2xl font-semibold">Enrico's</span>
          </div>

          <div className="text-center md:text-left">
            <p className="text-sm opacity-90">
              © {new Date().getFullYear()} Enrico's Hair Cutting for Men. All rights reserved.
            </p>
            <p className="text-sm opacity-75 mt-1">3516 Fifth Avenue, Oakland, Pittsburgh, PA 15213</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
