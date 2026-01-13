// Floating WhatsApp button with prefilled message
export default function WhatsAppButton() {
  const phoneNumber = "919876543210" // Replace with your WhatsApp number
  const message = "Hi! I'm interested in your Sikkim travel packages. Can you help me plan my trip?" // Prefilled message

  // URL encode the message
  const encodedMessage = encodeURIComponent(message)
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 bg-accent hover:bg-accent/90 text-primary rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center group"
      style={{ width: "56px", height: "56px" }}
    >
      {/* WhatsApp Icon */}
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.95 1.493c-1.426.829-2.631 1.944-3.512 3.219-1.382 2.016-1.628 4.41-.73 6.512.898 2.102 2.836 3.656 5.159 3.956 2.322.3 4.74-.362 6.316-1.834 1.185-1.061 2.082-2.396 2.581-3.876.499-1.48.541-3.08.12-4.571-.421-1.492-1.345-2.822-2.583-3.814-1.237-.992-2.698-1.543-4.21-1.585zm0 0" />
      </svg>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-3 bg-foreground text-background px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Chat with us
      </div>
    </a>
  )
}
