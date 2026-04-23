import { useState } from 'react'
import { apiFetch } from '../../lib/api'

type AdmissionForm = {
  surname: string
  firstName: string
  lastName: string
  parentName: string
  parentPhone: string
  classChoice: 'JSS1' | 'SS1' | ''
}

export function AdmissionPage() {
  const [form, setForm] = useState<AdmissionForm>({
    surname: '',
    firstName: '',
    lastName: '',
    parentName: '',
    parentPhone: '',
    classChoice: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admissions</h1>
        <p className="mt-2 text-slate-700">
          Apply for admission by filling the form below.
        </p>
      </div>

      <form
        className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        onSubmit={async (e) => {
          e.preventDefault()
          setError('')
          setLoading(true)
          try {
            await apiFetch('/api/public/admissions', {
              method: 'POST',
              body: JSON.stringify(form),
            })
            setSubmitted(true)
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Submission failed')
          } finally {
            setLoading(false)
          }
        }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Field
            label="Surname"
            value={form.surname}
            onChange={(v) => setForm((s) => ({ ...s, surname: v }))}
          />
          <Field
            label="First Name"
            value={form.firstName}
            onChange={(v) => setForm((s) => ({ ...s, firstName: v }))}
          />
        </div>
        <Field
          label="Last Name"
          value={form.lastName}
          onChange={(v) => setForm((s) => ({ ...s, lastName: v }))}
        />
        <Field
          label="Parent Name"
          value={form.parentName}
          onChange={(v) => setForm((s) => ({ ...s, parentName: v }))}
        />
        <Field
          label="Parent Phone Number"
          value={form.parentPhone}
          onChange={(v) => setForm((s) => ({ ...s, parentPhone: v }))}
          placeholder="+234..."
        />
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-800">Select Class</span>
          <select
            className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-emerald-500"
            value={form.classChoice}
            onChange={(e) =>
              setForm((s) => ({
                ...s,
                classChoice: e.target.value as AdmissionForm['classChoice'],
              }))
            }
          >
            <option value="">Select…</option>
            <option value="JSS1">JSS1</option>
            <option value="SS1">SS1</option>
          </select>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          {loading ? 'Submitting…' : 'Submit'}
        </button>

        {submitted && (
          <div className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
            Application received. We will contact you shortly.
          </div>
        )}
        {error && <div className="text-sm text-rose-700">{error}</div>}
      </form>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium text-slate-800">{label}</span>
      <input
        className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-emerald-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  )
}

