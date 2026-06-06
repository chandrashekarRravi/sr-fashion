import { useState } from 'react'
import { Menu, Search, User, Heart, ShoppingBag, Star } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="px-6 md:px-10 py-4 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <nav className="hidden lg:flex gap-8 text-[11px] font-mono uppercase tracking-[0.18em]">
            <a href="#" className="hover:text-gold transition-colors">Kurtas</a>
            <a href="#" className="hover:text-gold transition-colors">Sarees</a>
            <a href="#" className="hover:text-gold transition-colors">Kids</a>
            <a href="#" className="hover:text-gold transition-colors">New Arrivals</a>
          </nav>
          <button className="lg:hidden justify-self-start text-foreground/70" aria-label="Menu">
            <Menu className="size-5" />
          </button>
          
          <div className="text-center">
            <h1 className="font-display text-2xl md:text-3xl font-semibold tracking-tight leading-none">S R FASHION</h1>
            <p className="text-[9px] font-mono tracking-[0.3em] uppercase opacity-60 mt-1">Tumkur, Karnataka</p>
          </div>
          
          <div className="flex items-center justify-end gap-5 text-foreground/70">
            <button aria-label="Search" className="hover:text-foreground transition-colors">
              <Search className="size-[18px]" />
            </button>
            <button aria-label="Account" className="hidden md:block hover:text-foreground transition-colors">
              <User className="size-[18px]" />
            </button>
            <button aria-label="Wishlist" className="hover:text-foreground transition-colors relative">
              <Heart className="size-[18px]" />
              <span className="absolute -top-1.5 -right-2 text-[9px] font-mono">2</span>
            </button>
            <button aria-label="Bag" className="hover:text-foreground transition-colors relative">
              <ShoppingBag className="size-[18px]" />
              <span className="absolute -top-1.5 -right-2 text-[9px] font-mono">0</span>
            </button>
          </div>
        </div>
      </header>

      <section className="relative h-[88vh] min-h-[640px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img src="/hero.png" alt="S R Fashion Collection" className="w-full h-full object-cover animate-ken-burns" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-black/25"></div>
        </div>
        <div className="relative text-center text-ivory animate-fade-up px-6 max-w-5xl">
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] mb-6 block opacity-90">Spring / Summer Collection · MMXXVI</span>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl italic leading-[0.95] mb-4">The Weaver's Poetry</h2>
          <p className="font-display text-xl md:text-2xl text-ivory/85 italic max-w-2xl mx-auto mb-10">Handcrafted kurtas & timeless sarees, drawn from the looms of Rajasthan.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-ivory text-foreground px-10 py-4 text-[11px] font-mono uppercase tracking-[0.25em] hover:bg-gold hover:text-ivory transition-all duration-500">Shop Kurtas</button>
            <button className="border border-ivory/50 backdrop-blur-sm text-ivory px-10 py-4 text-[11px] font-mono uppercase tracking-[0.25em] hover:bg-ivory hover:text-foreground transition-all duration-500">Explore Sarees</button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/70 font-mono text-[10px] uppercase tracking-[0.3em] animate-fade-up [animation-delay:600ms]">Scroll to discover</div>
      </section>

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

      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl animate-fade-up">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary mb-4 block">Featured Collection</span>
            <h3 className="font-display text-4xl md:text-5xl mb-6">The Chanderi Edit</h3>
            <p className="text-foreground/70 leading-relaxed text-pretty italic font-display text-lg">Lightweight, translucent, and imbued with the grace of hand-woven dreams. Our latest kurta collection celebrates the very heart of our heritage.</p>
          </div>
          <div className="text-right animate-fade-up [animation-delay:100ms]">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-gold mb-2 block">Limited Edition</span>
            <div className="h-px w-24 bg-gold ml-auto"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Card 1 */}
          <article className="group cursor-pointer animate-fade-up" style={{ animationDelay: '200ms' }}>
            <div className="relative overflow-hidden aspect-[3/4] mb-6 bg-sand">
              <img src="https://images.unsplash.com/photo-1616149562385-1d84e79478bf?q=80&w=800&auto=format&fit=crop" alt="Ivory Muslin Kurta" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest text-maroon bg-ivory/95 px-3 py-1.5">Festive</div>
              <button aria-label="Add to wishlist" className="absolute top-4 right-4 size-9 bg-ivory/95 grid place-items-center text-foreground/70 hover:text-maroon transition-colors">
                <Heart className="size-4" />
              </button>
              <button className="absolute bottom-0 inset-x-0 bg-foreground text-ivory py-4 text-[10px] font-mono uppercase tracking-[0.25em] translate-y-full group-hover:translate-y-0 transition-transform duration-500">Quick View</button>
            </div>
            <div className="flex items-baseline justify-between">
              <h4 className="font-display text-xl">Ivory Muslin Kurta</h4>
              <p className="font-mono text-[11px] opacity-70">₹ 12,500</p>
            </div>
          </article>
          
          {/* Card 2 */}
          <article className="group cursor-pointer animate-fade-up md:mt-12" style={{ animationDelay: '300ms' }}>
            <div className="relative overflow-hidden aspect-[3/4] mb-6 bg-sand">
              <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop" alt="Mahogany Chanderi" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest text-maroon bg-ivory/95 px-3 py-1.5">Bestseller</div>
              <button aria-label="Add to wishlist" className="absolute top-4 right-4 size-9 bg-ivory/95 grid place-items-center text-foreground/70 hover:text-maroon transition-colors">
                <Heart className="size-4" />
              </button>
              <button className="absolute bottom-0 inset-x-0 bg-foreground text-ivory py-4 text-[10px] font-mono uppercase tracking-[0.25em] translate-y-full group-hover:translate-y-0 transition-transform duration-500">Quick View</button>
            </div>
            <div className="flex items-baseline justify-between">
              <h4 className="font-display text-xl">Mahogany Chanderi</h4>
              <p className="font-mono text-[11px] opacity-70">₹ 18,900</p>
            </div>
          </article>
          
          {/* Card 3 */}
          <article className="group cursor-pointer animate-fade-up" style={{ animationDelay: '400ms' }}>
            <div className="relative overflow-hidden aspect-[3/4] mb-6 bg-sand">
              <img src="https://images.unsplash.com/photo-1621345474665-27a3c30ea515?q=80&w=800&auto=format&fit=crop" alt="Sage Heirloom Kurta" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest text-maroon bg-ivory/95 px-3 py-1.5">New</div>
              <button aria-label="Add to wishlist" className="absolute top-4 right-4 size-9 bg-ivory/95 grid place-items-center text-foreground/70 hover:text-maroon transition-colors">
                <Heart className="size-4" />
              </button>
              <button className="absolute bottom-0 inset-x-0 bg-foreground text-ivory py-4 text-[10px] font-mono uppercase tracking-[0.25em] translate-y-full group-hover:translate-y-0 transition-transform duration-500">Quick View</button>
            </div>
            <div className="flex items-baseline justify-between">
              <h4 className="font-display text-xl">Sage Heirloom Kurta</h4>
              <p className="font-mono text-[11px] opacity-70">₹ 14,200</p>
            </div>
          </article>
        </div>
      </section>

      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-16">
            <div className="h-px flex-1 bg-border"></div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.5em] text-foreground/50">Shop by Category</h2>
            <div className="h-px flex-1 bg-border"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
            <a href="#" className="group cursor-pointer">
              <div className="aspect-square bg-ivory mb-4 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop" alt="Cotton Kurtas" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </div>
              <p className="text-center font-display text-lg italic">Cotton Kurtas</p>
            </a>
            <a href="#" className="group cursor-pointer">
              <div className="aspect-square bg-ivory mb-4 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1583391733958-6927909c0ec3?q=80&w=600&auto=format&fit=crop" alt="Silk Kurtas" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </div>
              <p className="text-center font-display text-lg italic">Silk Kurtas</p>
            </a>
            <a href="#" className="group cursor-pointer">
              <div className="aspect-square bg-ivory mb-4 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop" alt="Festive Edit" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </div>
              <p className="text-center font-display text-lg italic">Festive Edit</p>
            </a>
            <a href="#" className="group cursor-pointer">
              <div className="aspect-square bg-ivory mb-4 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1610189044274-12cb071e6c38?q=80&w=600&auto=format&fit=crop" alt="Silk Sarees" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </div>
              <p className="text-center font-display text-lg italic">Silk Sarees</p>
            </a>
            <a href="#" className="group cursor-pointer">
              <div className="aspect-square bg-ivory mb-4 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1621345474665-27a3c30ea515?q=80&w=600&auto=format&fit=crop" alt="Block Prints" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </div>
              <p className="text-center font-display text-lg italic">Block Prints</p>
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold mb-3 block">Just Landed</span>
            <h2 className="font-display text-4xl md:text-5xl">New Arrivals</h2>
          </div>
          <a href="#" className="hidden md:inline-block text-[10px] font-mono uppercase tracking-[0.25em] border-b border-foreground/30 pb-1 hover:border-gold hover:text-gold transition-colors">View All &rarr;</a>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {[1,2,3,4].map((i) => (
            <article key={i} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-sand mb-4">
                <img src={`https://images.unsplash.com/photo-1616149562385-1d84e79478bf?q=80&w=600&auto=format&fit=crop&sig=${i}`} alt="Tunic" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <button className="absolute bottom-3 inset-x-3 bg-ivory/95 text-foreground py-3 text-[10px] font-mono uppercase tracking-[0.25em] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">Add to Bag</button>
              </div>
              <h4 className="font-display text-lg leading-tight">Sage Cotton Tunic</h4>
              <div className="flex items-center justify-between mt-1">
                <p className="font-mono text-[10px] opacity-70">₹ 6,400</p>
                <div className="flex gap-0.5 text-gold">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="size-3 fill-gold" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-foreground text-ivory py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-28 items-center">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1610189044274-12cb071e6c38?q=80&w=1000&auto=format&fit=crop" alt="Banarasi silk saree" className="w-full aspect-[4/5] object-cover ring-1 ring-ivory/10" />
            <div className="absolute -bottom-10 -right-6 md:-right-10 w-44 md:w-64 aspect-square hidden md:block">
              <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=500&auto=format&fit=crop" alt="Silk weave macro" className="w-full h-full object-cover outline outline-8 outline-foreground" />
            </div>
          </div>
          <div className="space-y-8 animate-fade-up">
            <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-gold">The 20% · Rare Acquisitions</span>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05]">Imperial <em className="italic text-gold">Banarasi</em> Silks</h2>
            <p className="text-ivory/65 leading-relaxed text-lg md:text-xl font-light max-w-lg">Hand-loomed in the ancient city of Varanasi, these six yards of pure silk represent the pinnacle of Indian artisanal mastery — a heritage worn for generations.</p>
            <div className="flex flex-wrap gap-6 items-center pt-4">
              <a href="#" className="inline-block border-b border-gold text-gold py-2 font-mono text-xs uppercase tracking-[0.25em] hover:text-ivory hover:border-ivory transition-colors">View the Saree Gallery</a>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ivory/40">From ₹ 38,000</span>
            </div>
          </div>
        </div>
      </section>
      
      {/* Best Sellers Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-maroon mb-4 block">Most Loved</span>
        <h2 className="font-display text-4xl md:text-5xl italic mb-16">Best Sellers</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {/* Best Seller 1 */}
          <article className="group cursor-pointer">
            <div className="relative aspect-[3/4] overflow-hidden bg-sand mb-4">
              <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop" alt="Mahogany Chanderi Kurta" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <button aria-label="Add to wishlist" className="absolute top-3 right-3 size-8 bg-ivory grid place-items-center text-foreground/70 hover:text-maroon transition-colors rounded-sm">
                <Heart className="size-3.5" />
              </button>
              <button className="absolute bottom-0 inset-x-0 bg-maroon text-ivory py-3 text-[9px] font-mono uppercase tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500">Add to Bag</button>
            </div>
            <h4 className="font-display text-lg text-foreground/80 mb-1">Mahogany Chanderi Kurta</h4>
            <div className="flex items-center gap-2 mb-1">
              <div className="flex text-gold">
                {[1,2,3,4,5].map(star => <Star key={star} className="size-2.5 fill-gold" />)}
              </div>
              <span className="text-[10px] text-foreground/50 font-sans">(248)</span>
            </div>
            <p className="font-mono text-[10px]">₹ 18,900</p>
          </article>

          {/* Best Seller 2 */}
          <article className="group cursor-pointer">
            <div className="relative aspect-[3/4] overflow-hidden bg-sand mb-4">
              <img src="https://images.unsplash.com/photo-1616149562385-1d84e79478bf?q=80&w=600&auto=format&fit=crop" alt="Ivory Hand-Embroidered" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <button aria-label="Add to wishlist" className="absolute top-3 right-3 size-8 bg-ivory grid place-items-center text-foreground/70 hover:text-maroon transition-colors rounded-sm">
                <Heart className="size-3.5" />
              </button>
              <button className="absolute bottom-0 inset-x-0 bg-maroon text-ivory py-3 text-[9px] font-mono uppercase tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500">Add to Bag</button>
            </div>
            <h4 className="font-display text-lg text-foreground/80 mb-1">Ivory Hand-Embroidered</h4>
            <div className="flex items-center gap-2 mb-1">
              <div className="flex text-gold">
                {[1,2,3,4,5].map(star => <Star key={star} className="size-2.5 fill-gold" />)}
              </div>
              <span className="text-[10px] text-foreground/50 font-sans">(312)</span>
            </div>
            <p className="font-mono text-[10px]">₹ 12,500</p>
          </article>

          {/* Best Seller 3 */}
          <article className="group cursor-pointer">
            <div className="relative aspect-[3/4] overflow-hidden bg-sand mb-4">
              <img src="https://images.unsplash.com/photo-1610189044274-12cb071e6c38?q=80&w=600&auto=format&fit=crop" alt="Gold Banarasi Six-Yard" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <button aria-label="Add to wishlist" className="absolute top-3 right-3 size-8 bg-ivory grid place-items-center text-foreground/70 hover:text-maroon transition-colors rounded-sm">
                <Heart className="size-3.5" />
              </button>
              <button className="absolute bottom-0 inset-x-0 bg-[#2a2624] text-ivory py-3 text-[9px] font-mono uppercase tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500">Add to Bag</button>
            </div>
            <h4 className="font-display text-lg text-foreground/80 mb-1">Gold Banarasi Six-Yard</h4>
            <div className="flex items-center gap-2 mb-1">
              <div className="flex text-gold">
                {[1,2,3,4,5].map(star => <Star key={star} className="size-2.5 fill-gold" />)}
              </div>
              <span className="text-[10px] text-foreground/50 font-sans">(156)</span>
            </div>
            <p className="font-mono text-[10px]">₹ 42,000</p>
          </article>

          {/* Best Seller 4 */}
          <article className="group cursor-pointer">
            <div className="relative aspect-[3/4] overflow-hidden bg-sand mb-4">
              <img src="https://images.unsplash.com/photo-1621345474665-27a3c30ea515?q=80&w=600&auto=format&fit=crop" alt="Sage Block Print Tunic" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <button aria-label="Add to wishlist" className="absolute top-3 right-3 size-8 bg-ivory grid place-items-center text-foreground/70 hover:text-maroon transition-colors rounded-sm">
                <Heart className="size-3.5" />
              </button>
              <button className="absolute bottom-0 inset-x-0 bg-[#2a2624] text-ivory py-3 text-[9px] font-mono uppercase tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500">Add to Bag</button>
            </div>
            <h4 className="font-display text-lg text-foreground/80 mb-1">Sage Block Print Tunic</h4>
            <div className="flex items-center gap-2 mb-1">
              <div className="flex text-gold">
                {[1,2,3,4].map(star => <Star key={star} className="size-2.5 fill-gold" />)}
                <Star className="size-2.5 fill-foreground/20 text-transparent" />
              </div>
              <span className="text-[10px] text-foreground/50 font-sans">(421)</span>
            </div>
            <p className="font-mono text-[10px]">₹ 8,200</p>
          </article>
        </div>
      </section>

      {/* Philosophy Section */}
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
            S R Fashion was founded on the belief that traditional Indian craftsmanship deserves a place in the modern wardrobe. Every thread is spun with purpose, every dye mixed with memory — a quiet conversation between heritage and the woman who wears it today.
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

      {/* The Inner Circle Section */}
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
                Subscribe <span>&rarr;</span>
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
          <div className="bg-sand relative overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=600&auto=format&fit=crop" alt="Woman in white kurta" className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110" />
          </div>
          <div className="bg-sand relative overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?q=80&w=600&auto=format&fit=crop" alt="Embroidery detail" className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110" />
          </div>
          <div className="bg-sand relative overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=600&auto=format&fit=crop" alt="Artisan tools" className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110" />
          </div>
          <div className="bg-sand relative overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?q=80&w=600&auto=format&fit=crop" alt="Folded garments" className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-110" />
          </div>
        </div>
      </section>

      <footer className="bg-foreground text-ivory/70 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h2 className="font-display text-3xl text-ivory mb-6">S R FASHION</h2>
              <p className="font-sans text-sm max-w-xs leading-relaxed">We have a huge collection for women and children. Visit us at our outlet mall in Tumkur, Karnataka.</p>
              <div className="mt-4 space-y-2 text-sm text-ivory/60">
                <p>MG Rd, 3rd Cross, Ward No. 18</p>
                <p>Tumkur, Karnataka 572101</p>
                <p>Phone: 085537 75039</p>
              </div>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory mb-4">Shop</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-gold transition-colors">Kurtas</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Sarees</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Kids</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Festive Collection</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory mb-4">Support</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-gold transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Size Guide</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Track Order</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory mb-4">Newsletter</h4>
              <p className="text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Enter your email address" className="bg-transparent border border-ivory/20 px-4 py-2 w-full text-sm outline-none focus:border-gold transition-colors" />
                <button className="bg-ivory text-foreground px-6 py-2 text-[10px] font-mono uppercase tracking-[0.2em] hover:bg-gold hover:text-ivory transition-colors">Subscribe</button>
              </div>
            </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-ivory/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 S R Fashion. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold transition-colors">Instagram</a>
            <a href="#" className="hover:text-gold transition-colors">Facebook</a>
            <a href="#" className="hover:text-gold transition-colors">Pinterest</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
