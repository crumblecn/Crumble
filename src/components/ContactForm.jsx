import { useMemo, useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'

const initialFields = {
  name: '',
  email: '',
  phone: '',
  orderType: '',
  message: '',
}

export default function ContactForm({ orderTypes, whatsappHref, whatsappIcon, submissionEmail }) {
  const [fields, setFields] = useState(initialFields)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const validators = useMemo(
    () => ({
      name: (value) => (!value.trim() ? 'Cuéntanos tu nombre.' : ''),
      email: (value) =>
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Escribe un correo válido.' : '',
      phone: (value) =>
        value.replace(/\D/g, '').length < 10 ? 'Comparte un número de contacto válido.' : '',
      orderType: (value) => (!value ? 'Selecciona el tipo de pedido.' : ''),
      message: (value) =>
        value.trim().length < 12 ? 'Déjanos un poco más de contexto para ayudarte mejor.' : '',
    }),
    [],
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setFields((current) => ({ ...current, [name]: value }))
    setSubmitted(false)
    setSubmitError('')

    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: validators[name](value) }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget

    const nextErrors = Object.fromEntries(
      Object.entries(fields).map(([key, value]) => [key, validators[key](value)]),
    )

    const hasErrors = Object.values(nextErrors).some(Boolean)
    setErrors(nextErrors)

    if (hasErrors) {
      setSubmitted(false)
      return
    }

    setIsSending(true)
    setSubmitError('')

    try {
      const formData = new FormData(form)
      formData.append('_subject', 'Nueva solicitud de pedido - Crumble')
      formData.append('_template', 'table')
      formData.append('_replyto', fields.email.trim())

      const response = await fetch(`https://formsubmit.co/ajax/${submissionEmail}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      const data = await response.json().catch(() => null)

      if (!response.ok || data?.success === false) {
        throw new Error(data?.message || 'No se pudo enviar la solicitud.')
      }

      setSubmitted(true)
      setErrors({})
      setFields(initialFields)
    } catch (error) {
      setSubmitted(false)
      setSubmitError(
        'No pudimos enviar tu solicitud por correo en este momento. Si es la primera vez, revisa crumble.cn@gmail.com para confirmar la activación del formulario o escríbenos por WhatsApp.',
      )
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="section-card p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-mocha">Cuéntanos tu idea</p>
          <h3 className="mt-2 font-serif text-3xl text-truffle">Formulario de pedidos</h3>
        </div>
        <span className="rounded-full bg-cinnamon/10 px-3 py-1 text-xs font-semibold text-cacao">
          Respuesta ágil
        </span>
      </div>

      <form className="mt-8 space-y-4" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-mocha">Nombre</span>
            <input
              type="text"
              name="name"
              value={fields.name}
              onChange={handleChange}
              className="field-input"
              placeholder="Tu nombre"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? <span className="mt-2 block text-xs text-red-600">{errors.name}</span> : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-mocha">Correo</span>
            <input
              type="email"
              name="email"
              value={fields.email}
              onChange={handleChange}
              className="field-input"
              placeholder="hola@correo.com"
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? <span className="mt-2 block text-xs text-red-600">{errors.email}</span> : null}
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-mocha">Teléfono</span>
            <input
              type="tel"
              name="phone"
              value={fields.phone}
              onChange={handleChange}
              className="field-input"
              placeholder="319 439 8416"
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone ? <span className="mt-2 block text-xs text-red-600">{errors.phone}</span> : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-mocha">Tipo de pedido</span>
            <select
              name="orderType"
              value={fields.orderType}
              onChange={handleChange}
              className="field-input"
              aria-invalid={Boolean(errors.orderType)}
            >
              <option value="">Selecciona una opción</option>
              {orderTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.orderType ? (
              <span className="mt-2 block text-xs text-red-600">{errors.orderType}</span>
            ) : null}
          </label>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-mocha">Mensaje</span>
          <textarea
            name="message"
            rows="5"
            value={fields.message}
            onChange={handleChange}
            className="field-input resize-none"
            placeholder="Cuéntanos fecha, cantidad aproximada, sabores o el tipo de celebración."
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message ? <span className="mt-2 block text-xs text-red-600">{errors.message}</span> : null}
        </label>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={isSending}
            className={`primary-button ${isSending ? 'cursor-wait opacity-80 hover:translate-y-0 hover:bg-truffle' : ''}`}
          >
            {isSending ? 'Enviando...' : 'Enviar solicitud'}
            <Check size={16} />
          </button>

          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="secondary-button">
            Prefiero WhatsApp
            {whatsappIcon ? (
              <img src={whatsappIcon} alt="" aria-hidden="true" className="h-5 w-5 rounded-[0.4rem] object-contain" />
            ) : (
              <MessageCircle size={16} />
            )}
          </a>
        </div>
      </form>

      {submitError ? (
        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {submitError}
        </div>
      ) : null}

      {submitted ? (
        <div className="mt-5 rounded-2xl border border-olive/20 bg-olive/10 px-4 py-3 text-sm text-truffle">
          Gracias por escribirnos. Tu solicitud fue enviada al correo de Crumble y pronto te contactaremos.
        </div>
      ) : (
        <p className="mt-5 text-sm leading-6 text-mocha">
          Si tu pedido es para hoy o para un evento cercano, escríbenos por WhatsApp y te ayudamos más rápido.
        </p>
      )}
    </div>
  )
}
