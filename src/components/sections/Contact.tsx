import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'
import { Button } from '../ui/Button'
import { SectionHeader } from '../ui/SectionHeader'
import { contactInfo } from '../../data/portfolio'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

const initialForm: FormData = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange =
    (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
    }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setForm(initialForm)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const contactItems = [
    { icon: FiMail, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    {
      icon: FiPhone,
      label: 'Phone',
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone.replace(/\s/g, '')}`,
    },
    { icon: FiMapPin, label: 'Location', value: contactInfo.location },
    { icon: FiGithub, label: 'GitHub', value: 'View repositories', href: contactInfo.github },
  ]

  return (
    <section
      id="contact"
      className="section-divider section-glow relative py-20 md:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          id="contact-heading"
          label="005 // CONTACT"
          title="Get In Touch"
          statusTop="// CHANNEL OPEN"
          statusBottom="STATUS: READY"
        />

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-3 lg:col-span-2"
          >
            {contactItems.map((item, index) => {
              const Icon = item.icon
              const content = (
                <div className="card group flex items-start gap-4 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 transition-colors group-hover:border-cyan-500/40 group-hover:bg-cyan-500/15">
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-cyan-400">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm text-[#a3a3a3] transition-colors group-hover:text-white/90">
                      {item.value}
                    </p>
                  </div>
                </div>
              )

              return item.href ? (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="block"
                >
                  {content}
                </motion.a>
              ) : (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  {content}
                </motion.div>
              )
            })}
          </motion.div>

          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="card-glow p-6 lg:col-span-3 md:p-8"
            noValidate
          >
            <div className="relative z-10 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.1em] text-[#737373]"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Your name"
                  className="input-field"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.1em] text-[#737373]"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@email.com"
                  className="input-field"
                />
              </div>
            </div>

            <div className="relative z-10 mt-5">
              <label
                htmlFor="subject"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.1em] text-[#737373]"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange('subject')}
                placeholder="Project inquiry"
                className="input-field"
              />
            </div>

            <div className="relative z-10 mt-5">
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.1em] text-[#737373]"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Tell me about your project..."
                className="input-field resize-none"
              />
            </div>

            <div className="relative z-10 mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button type="submit" className="w-full sm:w-auto">
                <FiSend aria-hidden="true" />
                Send Message
              </Button>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="font-mono text-xs text-cyan-400"
                  role="status"
                >
                  Message sent — I&apos;ll get back to you soon.
                </motion.p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
