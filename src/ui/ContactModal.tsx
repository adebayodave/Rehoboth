import { useEffect, useMemo, useState } from 'react'
import emailjs from '@emailjs/browser'

type Props = {
  open: boolean
  onClose: () => void
}

type FormState = {
  name: string
  email: string
  message: string
}

export function ContactModal({ open, onClose }: Props) {
  const [state, setState] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle',
  )

  useEffect(() => {
    if (!open) return
    setStatus('idle')
  }, [open])

  const canSend = useMemo(() => {
    return (
      state.name.trim().length > 1 &&
      state.email.trim().length > 3 &&
      state.message.trim().length > 5
    )
  }, [state])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Rehoboth School"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-base font-semibold text-slate-900">
              Contact Us
            </div>
            <div className="mt-1 text-sm text-slate-600">
              Send a message to the school management.
            </div>
          </div>
          <button
            type="button"
            className="rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <form
          className="mt-5 grid gap-3"
          onSubmit={async (e) => {
            e.preventDefault()
            setStatus('sending')
            try {
              const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
              const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
              const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

              if (!serviceId || !templateId || !publicKey) {
                throw new Error('Email service is not configured')
              }

              await emailjs.send(
                serviceId,
                templateId,
                {
                  full_name: state.name,
                  email: state.email,
                  message: state.message,
                },
                { publicKey },
              )
              setStatus('sent')
              setState({ name: '', email: '', message: '' })
            } catch {
              setStatus('error')
            }
          }}
        >
          <label className="grid gap-1 text-sm">
            <span className="font-medium text-slate-800">Full Name</span>
            <input
              className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-emerald-500"
              value={state.name}
              onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
              placeholder="Your full name"
              autoComplete="name"
            />
          </label>

          <label className="grid gap-1 text-sm">
            <span className="font-medium text-slate-800">Email Address</span>
            <input
              className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-emerald-500"
              value={state.email}
              onChange={(e) =>
                setState((s) => ({ ...s, email: e.target.value }))
              }
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>

          <label className="grid gap-1 text-sm">
            <span className="font-medium text-slate-800">Message</span>
            <textarea
              className="min-h-28 resize-y rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-emerald-500"
              value={state.message}
              onChange={(e) =>
                setState((s) => ({ ...s, message: e.target.value }))
              }
              placeholder="Type your message..."
            />
          </label>

          <div className="mt-2 flex items-center justify-between gap-3">
            <div className="text-xs text-slate-600">
              {status === 'sent' && (
                <span className="font-medium text-emerald-700">
                  Message queued.
                </span>
              )}
              {status === 'error' && (
                <span className="font-medium text-rose-700">
                  Failed to send. Try again.
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={!canSend || status === 'sending'}
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending…' : 'Send'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

