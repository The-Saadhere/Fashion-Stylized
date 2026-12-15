import { MessageCircle } from "lucide-react"

export default function Whatsapp() {
  return (
    <a
      href="https://wa.me/923182942654?text=Hello!"
      aria-label="Message us on WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex size-12 items-center justify-center rounded-full bg-(--primary) text-(--primary-foreground) shadow-lg transition-colors hover:bg-(--primary)/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  )
}