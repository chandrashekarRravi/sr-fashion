import { useState } from 'react'
import { MapPin, Phone, Clock, Instagram, Facebook, Mail } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.name && form.email && form.message) {
      setSubmitted(true)
    }
  }

  return (
    <div>
      {/* ─── HERO ─── */}
      <section className="relative h-[55vh] min-h-[380px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/Collections/kurtas/1.jpg"
            alt="Contact SR Fashion"
            className="w-full h-full object-cover scale-105"
            style={{ objectPosition: 'center 30%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
        </div>
        <div className="relative text-center text-white px-6 max-w-3xl animate-fade-up">
          <span className="font-mono text-[10px] uppercase tracking-[0.5em] mb-5 block text-white/70">
            Get in Touch
          </span>
          <h1 className="font-display text-5xl md:text-7xl italic mb-4 leading-tight">
            Contact Us
          </h1>
          <p className="font-sans text-white/70 text-sm md:text-base max-w-lg mx-auto">
            We'd love to hear from you. Visit our store, call us, or send us a message below.
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ─── CONTACT GRID ─── */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">

          {/* ─── LEFT: INFO ─── */}
          <div className="space-y-10 animate-fade-up">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-gold mb-4 block">Find Us</span>
              <h2 className="font-display text-4xl md:text-5xl mb-6 leading-tight">
                The Tumkur <em className="italic">Atelier</em>
              </h2>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base max-w-md">
                Our flagship store in Tumkur is open every day. Come explore our full range of kurtas, sarees, and children's wear in person.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-5">
                <div className="size-10 bg-sand grid place-items-center shrink-0 mt-0.5">
                  <MapPin className="size-4 text-maroon" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/50 mb-1">Address</p>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    MG Rd, 3rd Cross, Ward No. 18<br />
                    Tumkur, Karnataka 572101
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="size-10 bg-sand grid place-items-center shrink-0 mt-0.5">
                  <Phone className="size-4 text-maroon" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/50 mb-1">Phone</p>
                  <a href="tel:08553775039" className="text-sm text-foreground/80 hover:text-gold transition-colors">
                    085537 75039
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="size-10 bg-sand grid place-items-center shrink-0 mt-0.5">
                  <Mail className="size-4 text-maroon" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/50 mb-1">Email</p>
                  <a href="mailto:hello@srfashion.in" className="text-sm text-foreground/80 hover:text-gold transition-colors">
                    hello@srfashion.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="size-10 bg-sand grid place-items-center shrink-0 mt-0.5">
                  <Clock className="size-4 text-maroon" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/50 mb-1">Store Hours</p>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Monday – Saturday: 10am – 8pm<br />
                    Sunday: 11am – 6pm
                  </p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/50 mb-4">Follow Us</p>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/srfashion.tumkur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="size-10 bg-sand grid place-items-center hover:bg-gold hover:text-ivory transition-colors duration-300"
                >
                  <Instagram className="size-4" />
                </a>
                <a
                  href="#"
                  className="size-10 bg-sand grid place-items-center hover:bg-gold hover:text-ivory transition-colors duration-300"
                >
                  <Facebook className="size-4" />
                </a>
              </div>
            </div>

            {/* Store image */}
            <div className="relative overflow-hidden aspect-[16/9]">
              <img
                src="/Collections/Sarees/2.jpg"
                alt="SR Fashion store"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-foreground/10" />
              <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2">
                <p className="font-mono text-[9px] uppercase tracking-widest text-foreground/70">Premium Outlet Mall · Tumkur</p>
              </div>
            </div>
          </div>

          {/* ─── RIGHT: FORM ─── */}
          <div className="animate-fade-up [animation-delay:150ms]">
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-gold mb-4 block">Send a Message</span>
            <h2 className="font-display text-4xl md:text-5xl mb-8 leading-tight">
              We'd love to <em className="italic">hear from you</em>
            </h2>

            {submitted ? (
              <div className="border border-gold p-10 text-center">
                <span className="text-gold font-mono text-2xl block mb-4">✦</span>
                <h3 className="font-display text-3xl italic mb-3">Thank you!</h3>
                <p className="text-foreground/60 text-sm">
                  We've received your message and will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8" id="contact-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-widest text-foreground/50 mb-2 block">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full bg-transparent border-b border-foreground/20 pb-3 outline-none focus:border-gold transition-colors text-sm placeholder:text-foreground/30"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-widest text-foreground/50 mb-2 block">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full bg-transparent border-b border-foreground/20 pb-3 outline-none focus:border-gold transition-colors text-sm placeholder:text-foreground/30"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="font-mono text-[10px] uppercase tracking-widest text-foreground/50 mb-2 block">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className="w-full bg-transparent border-b border-foreground/20 pb-3 outline-none focus:border-gold transition-colors text-sm placeholder:text-foreground/30"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-widest text-foreground/50 mb-2 block">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us more..."
                    className="w-full bg-transparent border-b border-foreground/20 pb-3 outline-none focus:border-gold transition-colors text-sm placeholder:text-foreground/30 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  id="contact-submit"
                  className="bg-foreground text-ivory px-12 py-4 text-[11px] font-mono uppercase tracking-[0.25em] hover:bg-gold transition-all duration-500 w-full sm:w-auto"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ─── MAP PLACEHOLDER ─── */}
      <section className="h-72 relative overflow-hidden bg-sand">
        <img
          src="/Collections/Kids/2.jpg"
          alt="Visit our store"
          className="w-full h-full object-cover grayscale opacity-40"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="size-8 text-maroon mx-auto mb-3" />
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/70">MG Rd, 3rd Cross · Tumkur, Karnataka 572101</p>
          </div>
        </div>
      </section>
    </div>
  )
}
