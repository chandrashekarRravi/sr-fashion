import { useState, useEffect, useRef } from 'react'
import { Heart, Star, ShoppingBag } from 'lucide-react'
import { useShop } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import QuickViewModal from '../components/QuickViewModal'

export default function Home() {
  const { products, wishlist, toggleWishlist, addToCart } = useShop()
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [heroOffset, setHeroOffset] = useState(0)
  const heroRef = useRef(null)
  const navigate = useNavigate()

  // Vertical parallax scroll effect on hero image
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY
        setHeroOffset(scrollY * 0.45)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Featured 3 products for Chanderi Edit section
  const featuredProducts = products.slice(0, 3)
  // New arrivals - last 4
  const newArrivals = products.slice(4, 8)
  // Best sellers - mix of products
  const bestSellers = products.slice(0, 4)

  return (
    <>
      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative h-[88vh] min-h-[640px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop"
            alt="S R Fashion Collection"
            className="w-full h-full object-cover scale-110"
            style={{ transform: `scale(1.1) translateY(${heroOffset}px)` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-black/25"></div>
        </div>
        <div className="relative text-center text-ivory animate-fade-up px-6 max-w-5xl">
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] mb-6 block opacity-90">Spring / Summer Collection · MMXXVI</span>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl italic leading-[0.95] mb-4">The Weaver's Poetry</h2>
          <p className="font-display text-xl md:text-2xl text-ivory/85 italic max-w-2xl mx-auto mb-10">Handcrafted kurtas & timeless sarees, drawn from the looms of Rajasthan.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/kurtas')} className="bg-ivory text-foreground px-10 py-4 text-[11px] font-mono uppercase tracking-[0.25em] hover:bg-gold hover:text-ivory transition-all duration-500">Shop Kurtas</button>
            <button onClick={() => navigate('/sarees')} className="border border-ivory/50 backdrop-blur-sm text-ivory px-10 py-4 text-[11px] font-mono uppercase tracking-[0.25em] hover:bg-ivory hover:text-foreground transition-all duration-500">Explore Sarees</button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/70 font-mono text-[10px] uppercase tracking-[0.3em] animate-fade-up [animation-delay:600ms]">Scroll to discover</div>
      </section>

      {/* ─── MARQUEE ─── */}
      <div className="bg-primary text-ivory overflow-hidden border-y border-ivory/10">
        <div className="flex animate-marquee whitespace-nowrap py-3">
          {[1, 2].map((i) => (
            <div key={i} className="flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] mx-10 inline-flex items-center gap-10">Complimentary shipping over ₹ 5,000 <span className="text-gold">✦</span></span>
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] mx-10 inline-flex items-center gap-10">Premium Outlet Mall <span className="text-gold">✦</span></span>
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] mx-10 inline-flex items-center gap-10">Easy 14-day returns <span className="text-gold">✦</span></span>
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] mx-10 inline-flex items-center gap-10">New collection — Spring/Summer 2026 <span className="text-gold">✦</span></span>
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] mx-10 inline-flex items-center gap-10">Artisan-led craftsmanship <span className="text-gold">✦</span></span>
            </div>
          ))}
        </div>
      </div>

      {/* ─── FEATURED / CHANDERI EDIT ─── */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl animate-fade-up">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-4 block">Featured Collection</span>
            <h2 className="font-display text-4xl md:text-5xl mb-6">The Chanderi Edit</h2>
            <p className="text-foreground/70 leading-relaxed text-pretty italic font-display text-lg">Lightweight, translucent, and imbued with the grace of hand-woven dreams.</p>
          </div>
          <div className="text-right animate-fade-up [animation-delay:100ms]">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-gold mb-2 block">Limited Edition</span>
            <div className="h-px w-24 bg-gold ml-auto"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {featuredProducts.map((product, idx) => (
            <article
              key={product.id}
              className={`group cursor-pointer animate-fade-up ${idx === 1 ? 'md:mt-12' : ''}`}
              style={{ animationDelay: `${200 + idx * 100}ms` }}
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-6 bg-sand">
                {/* Click image → product detail */}
                <div className="absolute inset-0 z-10 cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}></div>
                <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                {product.badge && (
                  <div className="absolute top-4 left-4 z-20 text-[10px] font-mono uppercase tracking-widest text-maroon bg-ivory/95 px-3 py-1.5">{product.badge}</div>
                )}
                {/* Wishlist (like) button */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id) }}
                  aria-label="Add to wishlist"
                  className={`absolute top-4 right-4 z-20 size-9 grid place-items-center transition-all duration-300 ${wishlist.includes(product.id) ? 'bg-maroon text-ivory' : 'bg-ivory/95 text-foreground/70 hover:text-maroon'}`}
                >
                  <Heart className={`size-4 transition-all ${wishlist.includes(product.id) ? 'fill-ivory scale-110' : ''}`} />
                </button>
                {/* Quick View */}
                <button
                  onClick={(e) => { e.stopPropagation(); setQuickViewProduct(product) }}
                  className="absolute bottom-0 inset-x-0 z-20 bg-foreground text-ivory py-4 text-[10px] font-mono uppercase tracking-[0.25em] translate-y-full group-hover:translate-y-0 transition-transform duration-500"
                >Quick View</button>
              </div>
              <div className="flex items-baseline justify-between">
                <h3
                  className="font-display text-xl cursor-pointer hover:text-gold transition-colors"
                  onClick={() => navigate(`/product/${product.id}`)}
                >{product.title}</h3>
                <p className="font-mono text-[11px] opacity-70">₹ {product.price.toLocaleString()}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── SHOP BY CATEGORY ─── */}
      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-border"></div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.5em] text-foreground/50">Shop by Category</h2>
            <div className="h-px flex-1 bg-border"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
            {[
              { label: 'Cotton Kurtas', cat: 'kurtas', img: 'https://picsum.photos/seed/cat1/600/600' },
              { label: 'Silk Kurtas', cat: 'kurtas', img: 'https://picsum.photos/seed/cat2/600/600' },
              { label: 'Festive Edit', cat: 'kids', img: 'https://picsum.photos/seed/cat3/600/600' },
              { label: 'Silk Sarees', cat: 'sarees', img: 'https://picsum.photos/seed/cat4/600/600' },
              { label: 'Block Prints', cat: 'new-arrivals', img: 'https://picsum.photos/seed/cat5/600/600' },
            ].map(({ label, cat, img }) => (
              <div key={label} className="group cursor-pointer" onClick={() => navigate(`/${cat}`)}>
                <div className="aspect-square bg-ivory mb-4 overflow-hidden">
                  <img src={img} alt={label} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                </div>
                <p className="text-center font-display text-lg italic">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEW ARRIVALS ─── */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold mb-3 block">Just Landed</span>
            <h2 className="font-display text-4xl md:text-5xl">New Arrivals</h2>
          </div>
          <button onClick={() => navigate('/new-arrivals')} className="hidden md:inline-block text-[10px] font-mono uppercase tracking-[0.25em] border-b border-foreground/30 pb-1 hover:border-gold hover:text-gold transition-colors">View All →</button>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {newArrivals.map((product) => (
            <article key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-sand mb-4">
                <div className="absolute inset-0 z-10" onClick={() => navigate(`/product/${product.id}`)}></div>
                <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <button
                  onClick={(e) => { e.stopPropagation(); addToCart(product) }}
                  className="absolute bottom-3 inset-x-3 z-20 bg-ivory/95 text-foreground py-3 text-[10px] font-mono uppercase tracking-[0.25em] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="size-3" /> Add to Bag
                </button>
              </div>
              <h3
                className="font-display text-lg leading-tight cursor-pointer hover:text-gold transition-colors"
                onClick={() => navigate(`/product/${product.id}`)}
              >{product.title}</h3>
              <div className="flex items-center justify-between mt-1">
                <p className="font-mono text-[10px] opacity-70">₹ {product.price.toLocaleString()}</p>
                <div className="flex gap-0.5 text-gold">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className={`size-3 ${star <= Math.round(product.rating) ? 'fill-gold' : 'fill-foreground/20 text-transparent'}`} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── BANARASI FEATURE ─── */}
      <section className="bg-foreground text-ivory py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-28 items-center">
          <div className="relative">
            <img src="https://picsum.photos/seed/banarasi/800/1000" alt="Banarasi silk saree" className="w-full aspect-[4/5] object-cover ring-1 ring-ivory/10" />
            <div className="absolute -bottom-10 -right-6 md:-right-10 w-44 md:w-64 aspect-square hidden md:block">
              <img src="https://picsum.photos/seed/macro/500/500" alt="Silk weave macro" className="w-full h-full object-cover outline outline-8 outline-foreground" />
            </div>
          </div>
          <div className="space-y-8 animate-fade-up">
            <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-gold">The 20% · Rare Acquisitions</span>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05]">Imperial <em className="italic text-gold">Banarasi</em> Silks</h2>
            <p className="text-ivory/65 leading-relaxed text-lg md:text-xl font-light max-w-lg">Hand-loomed in the ancient city of Varanasi, these six yards of pure silk represent the pinnacle of Indian artisanal mastery — a heritage worn for generations.</p>
            <div className="flex flex-wrap gap-6 items-center pt-4">
              <button onClick={() => navigate('/gallery')} className="inline-block border-b border-gold text-gold py-2 font-mono text-xs uppercase tracking-[0.25em] hover:text-ivory hover:border-ivory transition-colors">View the Saree Gallery</button>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ivory/40">From ₹ 38,000</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* ─── BEST SELLERS ─── */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-maroon mb-4 block">Most Loved</span>
        <h2 className="font-display text-4xl md:text-5xl italic mb-16">Best Sellers</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {bestSellers.map((product) => (
            <article key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-sand mb-4">
                <div className="absolute inset-0 z-10" onClick={() => navigate(`/product/${product.id}`)}></div>
                <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                {/* Like button */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id) }}
                  aria-label="Add to wishlist"
                  className={`absolute top-3 right-3 z-20 size-8 grid place-items-center rounded-sm transition-all duration-300 ${wishlist.includes(product.id) ? 'bg-maroon text-ivory' : 'bg-ivory text-foreground/70 hover:text-maroon'}`}
                >
                  <Heart className={`size-3.5 transition-all ${wishlist.includes(product.id) ? 'fill-ivory scale-110' : ''}`} />
                </button>
                {/* Add to Bag */}
                <button
                  onClick={(e) => { e.stopPropagation(); addToCart(product) }}
                  className="absolute bottom-0 inset-x-0 z-20 bg-maroon text-ivory py-3 text-[9px] font-mono uppercase tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex justify-center items-center gap-2"
                >
                  <ShoppingBag className="size-3" /> Add to Bag
                </button>
              </div>
              <h3
                className="font-display text-lg text-foreground/80 mb-1 cursor-pointer hover:text-gold transition-colors"
                onClick={() => navigate(`/product/${product.id}`)}
              >{product.title}</h3>
              <div className="flex items-center gap-2 mb-1">
                <div className="flex text-gold">
                  {[1,2,3,4,5].map(star => (
                    <Star key={star} className={`size-2.5 ${star <= Math.round(product.rating) ? 'fill-gold' : 'fill-foreground/20 text-transparent'}`} />
                  ))}
                </div>
                <span className="text-[10px] text-foreground/50 font-sans">({product.reviews})</span>
              </div>
              <p className="font-mono text-[10px]">₹ {product.price.toLocaleString()}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ─── PHILOSOPHY ─── */}
      <section className="py-24 px-6 border-t border-foreground/5 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="size-1 bg-maroon rounded-full"></div>
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-maroon">Our Philosophy</span>
            <div className="size-1 bg-maroon rounded-full"></div>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl italic leading-tight text-foreground/90 mb-8">
            "To dress a woman is to honour her quiet strength and vibrant history."
          </h2>
          <p className="text-foreground/60 leading-relaxed font-sans max-w-2xl mx-auto mb-20 text-sm md:text-base">
            S R Fashion was founded on the belief that traditional Indian craftsmanship deserves a place in the modern wardrobe. Every thread is spun with purpose, every dye mixed with memory.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-6 border-t border-foreground/10 pt-16 mb-16">
            <div>
              <p className="font-display text-4xl text-foreground/80 mb-2">30+</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-foreground/50">Years of Craft</p>
            </div>
            <div>
              <p className="font-display text-4xl text-foreground/80 mb-2">240</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-foreground/50">Artisan Partners</p>
            </div>
            <div>
              <p className="font-display text-4xl text-foreground/80 mb-2">12k</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-foreground/50">Garments Woven</p>
            </div>
          </div>
          <button className="border border-foreground/20 text-foreground px-10 py-4 text-[10px] font-mono uppercase tracking-[0.2em] hover:bg-foreground hover:text-ivory transition-colors">
            The Tumkur Atelier
          </button>
        </div>
      </section>

      {/* ─── INNER CIRCLE ─── */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="bg-maroon text-ivory/90 p-12 md:p-20 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-gold mb-6 block">The Inner Circle</span>
            <h2 className="font-display text-4xl md:text-5xl italic mb-6">Keep the conversation going.</h2>
            <p className="text-ivory/60 text-sm md:text-base leading-relaxed mb-12">
              Join our private mailing list for first access to limited silk drops, atelier stories, and seasonal previews.
            </p>
            <form className="mb-16 flex flex-col relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-transparent border-b border-ivory/20 pb-4 mb-8 outline-none focus:border-gold transition-colors text-sm italic text-ivory placeholder:text-ivory/40"
              />
              <button type="submit" className="self-start font-mono text-[9px] uppercase tracking-[0.3em] text-gold hover:text-ivory transition-colors flex items-center gap-2">
                Subscribe <span>→</span>
              </button>
            </form>
            <div className="flex items-center gap-2 text-ivory/50">
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] pt-0.5">@srfashion.tumkur</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 grid-rows-2 h-full min-h-[500px]">
          {[
            { src: 'https://picsum.photos/seed/circle1/600/800', alt: 'Woman in white kurta' },
            { src: 'https://picsum.photos/seed/circle2/600/800', alt: 'Embroidery detail' },
            { src: 'https://picsum.photos/seed/circle3/600/800', alt: 'Artisan tools' },
            { src: 'https://picsum.photos/seed/circle4/600/800', alt: 'Folded garments' },
          ].map(({ src, alt }) => (
            <div key={alt} className="bg-sand relative overflow-hidden group">
              <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110" />
            </div>
          ))}
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  )
}
