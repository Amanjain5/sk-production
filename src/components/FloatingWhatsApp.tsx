import React from 'react'

type FloatingWhatsAppProps = {
  phone?: string
  message?: string
  ariaLabel?: string
  className?: string
}

/**
 * Reusable floating WhatsApp button pinned to the bottom-left across all screens.
 */
function FloatingWhatsApp({
  phone = '918818881005',
  message = "Hi SKYP Studio, I'd like to discuss a project.",
  ariaLabel = 'Chat with us on WhatsApp',
  className = '',
}: FloatingWhatsAppProps) {
  const cleanPhone = phone.replace(/[^\d]/g, '')
  const href = message
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${cleanPhone}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      title={ariaLabel}
      className={`floating-whatsapp${className ? ` ${className}` : ''}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width="26"
        height="26"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.35.614 4.645 1.78 6.667L2.56 29.333l6.826-1.855A13.28 13.28 0 0 0 16.004 29.333C23.367 29.333 29.337 23.363 29.337 16S23.367 2.667 16.004 2.667Zm0 24.44a11.06 11.06 0 0 1-5.643-1.547l-.405-.24-4.05 1.1 1.081-3.95-.264-.42A11.05 11.05 0 0 1 4.896 16c0-6.125 4.983-11.108 11.108-11.108 6.124 0 11.107 4.983 11.107 11.108 0 6.124-4.983 11.107-11.107 11.107Zm6.093-8.323c-.334-.167-1.976-.975-2.283-1.087-.306-.111-.529-.167-.752.167-.223.334-.863 1.087-1.058 1.31-.195.223-.39.25-.724.084-.334-.167-1.41-.52-2.685-1.657-.992-.885-1.662-1.978-1.857-2.312-.195-.334-.021-.515.146-.681.15-.15.334-.39.501-.585.167-.195.223-.334.334-.557.112-.223.056-.418-.028-.585-.084-.167-.752-1.812-1.031-2.481-.271-.652-.547-.563-.752-.574l-.64-.011c-.223 0-.585.084-.891.418-.306.334-1.17 1.143-1.17 2.787 0 1.644 1.198 3.233 1.365 3.456.167.223 2.357 3.599 5.71 5.046.798.344 1.421.55 1.906.704.801.255 1.53.219 2.106.133.643-.096 1.976-.808 2.255-1.588.279-.78.279-1.449.195-1.588-.083-.14-.306-.223-.64-.39Z" />
      </svg>
    </a>
  )
}

export default FloatingWhatsApp
