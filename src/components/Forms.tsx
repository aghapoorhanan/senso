import { useState, type FormEvent, type ReactNode } from 'react'
import { Check } from 'lucide-react'
import { demoId, localDate } from '../utils/format'

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="field">{label}{children}</label>
}

export function Confirmation({ title, children }: { title: string; children: ReactNode }) {
  return <div className="confirmation" role="status"><Check size={27}/><h3>{title}</h3><div>{children}</div></div>
}

const hours = ['17:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30']

export function ReservationForm() {
  const [result, setResult] = useState<{ date: string; time: string; guests: string; id: string }>()
  const [error, setError] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fd = new FormData(event.currentTarget)
    const date = String(fd.get('date'))
    const time = String(fd.get('time'))
    const guests = String(fd.get('guests'))
    if (new Date(date + 'T' + time) <= new Date()) {
      setError('Choose a future date and time.')
      return
    }
    setError('')
    setResult({ date, time, guests, id: demoId('RS') })
  }
  if (result) return <><Confirmation title="Demo reservation complete"><p>{result.guests} guests on {new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(new Date(result.date + 'T12:00'))} at {result.time}.</p><p>Reference {result.id}. This preview creates no restaurant booking.</p></Confirmation><button type="button" className="button outline" onClick={() => setResult(undefined)}>New demo reservation</button></>
  return <form className="form-grid" onSubmit={submit}>
    <Field label="Date"><input name="date" type="date" min={localDate()} required /></Field>
    <Field label="Time"><select name="time" required defaultValue=""><option value="" disabled>Choose a time</option>{hours.map(hour => <option key={hour}>{hour}</option>)}</select></Field>
    <Field label="Number of guests"><select name="guests" defaultValue="2">{Array.from({ length: 8 }, (_, index) => <option key={index + 1}>{index + 1}</option>)}</select></Field>
    <Field label="Full name"><input name="name" autoComplete="name" maxLength={100} required /></Field>
    <Field label="Email"><input name="email" type="email" autoComplete="email" maxLength={150} required /></Field>
    <Field label="Phone number"><input name="phone" type="tel" autoComplete="tel" pattern="[+0-9\(\) .\-]{7,24}" title="Enter a phone number with 7 to 24 characters." required /></Field>
    <div className="span-form"><Field label="Special requests (optional)"><textarea name="requests" rows={3} maxLength={400} /></Field></div>
    {error && <p className="form-error span-form" role="alert">{error}</p>}
    <div className="span-form"><button type="submit" className="button gold">Preview reservation</button></div>
  </form>
}

export function InquiryForm() {
  const [id, setId] = useState('')
  if (id) return <Confirmation title="Demo inquiry complete"><p>Reference {id}. Your details stayed in this preview.</p></Confirmation>
  return <form className="form-grid" onSubmit={(event) => { event.preventDefault(); setId(demoId('PD')) }}>
    <p className="span-form muted">Try an inquiry for your occasion. This form is a portfolio demonstration.</p>
    <Field label="Full name"><input name="name" autoComplete="name" maxLength={100} required /></Field>
    <Field label="Email"><input name="email" type="email" autoComplete="email" maxLength={150} required /></Field>
    <Field label="Preferred date"><input name="date" type="date" min={localDate()} required /></Field>
    <Field label="Guest count"><input name="guests" type="number" min={2} max={24} required /></Field>
    <div className="span-form"><Field label="Tell us about your occasion"><textarea name="occasion" required maxLength={500} rows={4} /></Field></div>
    <div className="span-form"><button className="button gold" type="submit">Preview inquiry</button></div>
  </form>
}
