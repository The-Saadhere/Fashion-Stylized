export default function Whatsapp() {
  return (
    <a
      href="https://wa.me/923182942654?text=Hello!"
      className="fixed bottom-4 right-4 z-50 bg-(--primary) px-5 py-3 text-sm font-medium uppercase tracking-wide text-(--primary-foreground) shadow-lg transition-colors hover:bg-(--primary)/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
      target="_blank"
      rel="noopener noreferrer"
    >
      Message
    </a>
  )
}