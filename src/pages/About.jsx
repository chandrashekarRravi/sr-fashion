import { useNavigate } from 'react-router-dom'

export default function About() {
  const navigate = useNavigate()

  return (
    <div>
      {/* ─── HERO ─── */}
      <section className="relative h-[65vh] min-h-[460px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/Collections/Sarees/4.jpg"
            alt="About SR Fashion"
            className="w-full h-full object-cover scale-105"
            style={{ objectPosition: 'center 40%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        <div className="relative text-center text-white px-6 max-w-3xl animate-fade-up">
          <span className="font-mono text-[10px] uppercase tracking-[0.5em] mb-5 block text-white/70">
            Our Story · Since 1994
          </span>
          <h1 className="font-display text-5xl md:text-7xl italic mb-5 leading-tight">
            About S R Fashion
          </h1>
          <p className="font-sans text-white/70 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Three decades of weaving heritage into every thread, from the looms of India to the women of Tumkur.
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ─── OUR STORY ─── */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-6 animate-fade-up">
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-maroon block">Our Story</span>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Born from a love of <em className="italic text-gold">Indian craft</em>
            </h2>
            <p className="text-foreground/70 leading-relaxed text-base md:text-lg">
              S R Fashion was founded in 1994 in the heart of Tumkur, Karnataka, with a single mission: to bring the finest Indian handloom and artisan-crafted garments to women who cherish their roots.
            </p>
            <p className="text-foreground/70 leading-relaxed text-base md:text-lg">
              What began as a small boutique on MG Road has grown into a destination store for kurtas, sarees, and children's wear — each piece handpicked from weavers across Rajasthan, Varanasi, and Karnataka.
            </p>
            <p className="text-foreground/70 leading-relaxed text-base md:text-lg">
              We work directly with over 240 artisan partners, ensuring fair wages, sustainable practices, and the preservation of ancient weaving techniques that might otherwise be lost.
            </p>
          </div>
          <div className="relative">
            <img
              src="/Collections/Sarees/3.jpg"
              alt="Silk saree craftsmanship"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute -bottom-8 -left-8 w-48 aspect-square hidden md:block">
              <img
                src="/Collections/kurtas/1.jpg"
                alt="Kurta detail"
                className="w-full h-full object-cover outline outline-8 outline-background"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── PHILOSOPHY / STATS ─── */}
      <section className="py-24 bg-sand px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="size-1 bg-maroon rounded-full" />
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-maroon">Our Philosophy</span>
            <div className="size-1 bg-maroon rounded-full" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl italic leading-tight text-foreground/90 mb-8">
            "To dress a woman is to honour her quiet strength and vibrant history."
          </h2>
          <p className="text-foreground/60 leading-relaxed font-sans max-w-2xl mx-auto text-sm md:text-base">
            Every thread is spun with purpose, every dye mixed with memory. We believe traditional Indian craftsmanship deserves a proud place in the modern wardrobe.
          </p>
        </div>
        <div className="max-w-4xl mx-auto mt-20 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-6 border-t border-foreground/10 pt-16">
          <div className="text-center">
            <p className="font-display text-5xl text-foreground/80 mb-2">30+</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-foreground/50">Years of Craft</p>
          </div>
          <div className="text-center">
            <p className="font-display text-5xl text-foreground/80 mb-2">240</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-foreground/50">Artisan Partners</p>
          </div>
          <div className="text-center">
            <p className="font-display text-5xl text-foreground/80 mb-2">12k</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-foreground/50">Garments Woven</p>
          </div>
        </div>
      </section>

      {/* ─── TEAM / VALUES ─── */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-gold mb-4 block">What We Stand For</span>
          <h2 className="font-display text-4xl md:text-5xl">Our Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: 'Artisan-First',
              icon: '✦',
              desc: 'We pay fair wages, offer long-term partnerships, and actively invest in upskilling weavers across rural India.',
            },
            {
              title: 'Heritage Craft',
              icon: '◆',
              desc: 'Every piece we carry employs at least one traditional technique — block printing, zari weaving, or hand embroidery.',
            },
            {
              title: 'Sustainable Fashion',
              icon: '◇',
              desc: 'Natural dyes, handloom fabrics, and minimal waste packaging. Fashion that\'s good for the planet and the people.',
            },
          ].map(({ title, icon, desc }) => (
            <div key={title} className="border border-border p-8 group hover:border-gold transition-colors duration-500">
              <span className="text-gold font-mono text-xl mb-6 block">{icon}</span>
              <h3 className="font-display text-2xl mb-4 group-hover:text-gold transition-colors duration-300">{title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── IMAGE COLLAGE ─── */}
      <section className="grid grid-cols-2 md:grid-cols-4 h-[50vh] min-h-[300px]">
        {[
          { src: '/Collections/kurtas/2.jpg', alt: 'Chanderi kurta' },
          { src: '/Collections/Sarees/2.jpg', alt: 'Block print saree' },
          { src: '/Collections/Kids/1.jpg', alt: 'Kids festive wear' },
          { src: '/Collections/kurtas/5.jpg', alt: 'Tunic collection' },
        ].map(({ src, alt }) => (
          <div key={alt} className="relative overflow-hidden group">
            <img
              src={src}
              alt={alt}
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
            />
          </div>
        ))}
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 px-6 text-center bg-foreground text-ivory">
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-gold mb-4 block">Visit Us</span>
        <h2 className="font-display text-4xl md:text-5xl italic mb-6">Come find your next favourite piece</h2>
        <p className="text-ivory/60 text-sm md:text-base mb-10 max-w-md mx-auto">
          MG Rd, 3rd Cross, Ward No. 18, Tumkur, Karnataka 572101<br />
          Open daily 10am – 8pm · Phone: 085537 75039
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/gallery')}
            className="bg-ivory text-foreground px-10 py-4 text-[11px] font-mono uppercase tracking-[0.25em] hover:bg-gold hover:text-ivory transition-all duration-500"
          >
            View Gallery
          </button>
          <button
            onClick={() => navigate('/contact')}
            className="border border-ivory/40 text-ivory px-10 py-4 text-[11px] font-mono uppercase tracking-[0.25em] hover:bg-ivory hover:text-foreground transition-all duration-500"
          >
            Contact Us
          </button>
        </div>
      </section>
    </div>
  )
}
