'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Clock3, Mail, MapPin, Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import GetTheApp from '../components/GetTheApp'
import { PageHero, Section } from '../components/layout/Frame'
import { Reveal } from '../components/motion/Reveal'
import PageTransition from '../components/PageTransition'
import SiteFooter from '../components/SiteFooter'

const web3FormsAccessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY as
  | string
  | undefined

const web3FormsEndpoint = 'https://api.web3forms.com/submit'

const infoCards = [
  {
    title: 'Email us',
    body: ['hello@trukkas.com', 'support@trukkas.com'],
    icon: Mail,
  },
  {
    title: 'Based in Lagos',
    body: ['11B Pelewura Way, Airways Bus Stop, Apapa, Lagos'],
    icon: MapPin,
  },
  {
    title: 'Response time',
    body: [
      'We respond to all enquiries within one business day. Operational support is available seven days a week.',
    ],
    icon: Clock3,
  },
]

function TextInput({
  label,
  name,
  placeholder,
  type = 'text',
}: {
  label: string
  name: string
  placeholder: string
  type?: string
}) {
  return (
    <label className="grid gap-2 text-[14px] font-bold text-ink">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required
        className="h-12 rounded-[10px] border border-line bg-white px-4 text-[15px] text-ink outline-none transition placeholder:text-muted/70 focus:border-trukkas-blue focus:ring-4 focus:ring-trukkas-blue/10"
      />
    </label>
  )
}

function ContactForm() {
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!web3FormsAccessKey) {
      setSubmitState('error')
      setStatusMessage('Web3Forms access key is not configured yet.')
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const payload = {
      access_key: web3FormsAccessKey,
      subject: 'New Trukkas contact form message',
      from_name: 'Trukkas Landing',
      ...Object.fromEntries(formData.entries()),
    }

    setSubmitState('submitting')
    setStatusMessage('')

    try {
      const response = await fetch(web3FormsEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const result = (await response.json()) as { success?: boolean; message?: string }

      if (!response.ok || !result.success) {
        throw new Error(result.message ?? 'Web3Forms submission failed')
      }

      form.reset()
      setSubmitState('success')
      setStatusMessage('Message sent. We will get back to you within one business day.')
    } catch {
      setSubmitState('error')
      setStatusMessage('Something went wrong. Please try again or email us directly.')
    }
  }

  const isSubmitting = submitState === 'submitting'

  return (
    <motion.form
      className="px-6 py-12 md:px-12 md:py-16"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onSubmit={handleSubmit}
    >
      <h2 className="text-[28px] font-bold tracking-[-0.025em] text-ink md:text-[32px]">Send us a message</h2>
      <p className="mt-2 text-[16px] leading-7 text-muted">We reply to every message within one business day.</p>

      <div className="mt-8 grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextInput label="First name" name="firstName" placeholder="Adaeze" />
          <TextInput label="Last name" name="lastName" placeholder="Obi" />
        </div>
        <TextInput
          label="Email address"
          name="email"
          placeholder="adaeze@example.com"
          type="email"
        />
        <TextInput
          label="Phone number"
          name="phone"
          placeholder="+234 800 000 0000"
          type="tel"
        />

        <label className="grid gap-2 text-[14px] font-bold text-ink">
          I am a...
          <span className="relative">
            <select
              name="role"
              defaultValue=""
              required
              className="h-12 w-full appearance-none rounded-[10px] border border-line bg-white px-4 pr-11 text-[15px] text-ink outline-none transition focus:border-trukkas-blue focus:ring-4 focus:ring-trukkas-blue/10"
            >
              <option value="" disabled>
                Select your role
              </option>
              <option>Freight forwarder</option>
              <option>Owner-driver</option>
              <option>Trucking company</option>
              <option>Other</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
              size={18}
            />
          </span>
        </label>

        <label className="grid gap-2 text-[14px] font-bold text-ink">
          Message
          <textarea
            name="message"
            placeholder="Tell us what you need"
            required
            className="min-h-[140px] resize-none rounded-[10px] border border-line bg-white px-4 py-3.5 text-[15px] text-ink outline-none transition placeholder:text-muted/70 focus:border-trukkas-blue focus:ring-4 focus:ring-trukkas-blue/10"
          />
        </label>

        {statusMessage && (
          <p
            className={`rounded-[10px] px-4 py-3 text-[14px] font-bold ${
              submitState === 'success'
                ? 'bg-success/10 text-success'
                : 'bg-error/10 text-error'
            }`}
            role="status"
          >
            {statusMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="focus-ring mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-trukkas-blue px-5 text-[15px] font-bold text-white transition-colors hover:bg-[#0136c4] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? 'Sending...' : 'Send message'} <Send size={17} />
        </button>
      </div>
    </motion.form>
  )
}

function ContactDetails() {
  return (
    <div className="border-t border-line md:border-l md:border-t-0">
      {infoCards.map(({ title, body, icon: Icon }, index) => (
        <Reveal key={title} delay={index * 0.06} className="flex gap-5 border-b border-line px-6 py-10 last:border-b-0 md:px-12">
          <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-surface text-trukkas-blue ring-1 ring-inset ring-line">
            <Icon size={19} />
          </span>
          <div>
            <h3 className="text-[18px] font-bold text-ink">{title}</h3>
            <div className="mt-2 grid gap-1 text-[16px] leading-7 text-muted">
              {body.map((line) =>
                line.includes('@') ? (
                  <a key={line} href={`mailto:${line}`} className="focus-ring w-fit rounded-[4px] transition-colors hover:text-ink">
                    {line}
                  </a>
                ) : (
                  <p key={line}>{line}</p>
                ),
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

function ContactScreen() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact"
        title={'Ready to move\nsmarter?'}
        description="Download the app to post your first job, or register your trucking company on the web. For anything else, send us a message."
      />
      <Section>
        <div className="grid md:grid-cols-[1.15fr_0.85fr]">
          <ContactForm />
          <ContactDetails />
        </div>
      </Section>
      <GetTheApp />
      <SiteFooter />
    </PageTransition>
  )
}

export default ContactScreen
