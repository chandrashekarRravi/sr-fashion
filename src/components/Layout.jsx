import { useState } from 'react'
import { Menu, Search, User, Heart, ShoppingBag, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useShop } from '../context/ShopContext'
import Breadcrumbs from './Breadcrumbs'

export default function Layout({ children }) {
  const { cart, wishlist, products } = useShop()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const searchResults = searchQuery
    ? products.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.includes(searchQuery.toLowerCase()))
    : []

  const handleSearchNavigate = (id) => {
    setIsSearchOpen(false)
    setSearchQuery('')
    navigate(`/product/${id}`)
  }

  const handleMobileNav = (path) => {
    setIsMobileMenuOpen(false)
    navigate(path)
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col relative">
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="px-6 md:px-10 py-4 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <nav className="hidden lg:flex gap-8 text-[11px] font-mono uppercase tracking-[0.18em]">
            <Link to="/kurtas" className="hover:text-gold transition-colors">Kurtas</Link>
            <Link to="/sarees" className="hover:text-gold transition-colors">Sarees</Link>
            <Link to="/kids" className="hover:text-gold transition-colors">Kids</Link>
            <Link to="/new-arrivals" className="hover:text-gold transition-colors">New Arrivals</Link>
            <Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link>
            {/* <Link to="/about" className="hover:text-gold transition-colors">About</Link>
            <Link to="/contact" className="hover:text-gold transition-colors">Contact</Link> */}
          </nav>
          <button
            className="lg:hidden justify-self-start text-foreground/70 hover:text-foreground transition-colors"
            aria-label="Menu"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="size-5" />
          </button>

          <div className="text-center">
            <Link to="/">
              <h1 className="font-display text-2xl md:text-3xl font-semibold tracking-tight leading-none">your brand</h1>
              <p className="text-[9px] font-mono tracking-[0.3em] uppercase opacity-60 mt-1">location</p>
            </Link>
          </div>

          <div className="flex items-center justify-end gap-5 text-foreground/70">
            <button aria-label="Search" onClick={() => setIsSearchOpen(true)} className="hover:text-foreground transition-colors">
              <Search className="size-[18px]" />
            </button>
            <Link to="/profile" aria-label="Account" className="hidden md:block hover:text-foreground transition-colors">
              <User className="size-[18px]" />
            </Link>
            <Link to="/wishlist" aria-label="Wishlist" className="hover:text-foreground transition-colors relative">
              <Heart className="size-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-2 text-[9px] font-mono">{wishlist.length}</span>
              )}
            </Link>
            <Link to="/cart" aria-label="Bag" className="hover:text-foreground transition-colors relative">
              <ShoppingBag className="size-[18px]" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-2 text-[9px] font-mono">{cart.length}</span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-background flex flex-col p-6 animate-fade-up">
          <div className="flex justify-between items-center mb-12">
            <span className="font-display text-xl font-semibold tracking-tight">your brnad</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-foreground/70 hover:text-foreground transition-colors">
              <X className="size-8" />
            </button>
          </div>
          <nav className="flex flex-col gap-8 text-2xl font-display">
            <button onClick={() => handleMobileNav('/kurtas')} className="text-left hover:text-gold transition-colors">Kurtas</button>
            <button onClick={() => handleMobileNav('/sarees')} className="text-left hover:text-gold transition-colors">Sarees</button>
            <button onClick={() => handleMobileNav('/kids')} className="text-left hover:text-gold transition-colors">Kids</button>
            <button onClick={() => handleMobileNav('/new-arrivals')} className="text-left hover:text-gold transition-colors">New Arrivals</button>
            <button onClick={() => handleMobileNav('/gallery')} className="text-left hover:text-gold transition-colors">Gallery</button>
            <button onClick={() => handleMobileNav('/about')} className="text-left hover:text-gold transition-colors">About</button>
            <button onClick={() => handleMobileNav('/contact')} className="text-left hover:text-gold transition-colors">Contact</button>
            <div className="h-px w-full bg-border my-2"></div>
            <button onClick={() => handleMobileNav('/profile')} className="text-left flex items-center gap-4 hover:text-gold transition-colors">
              <User className="size-5" /> Account
            </button>
          </nav>
        </div>
      )}

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-sm flex flex-col p-6 md:p-12 animate-fade-up">
          <div className="flex justify-end mb-8">
            <button onClick={() => setIsSearchOpen(false)} className="text-foreground/70 hover:text-foreground transition-colors">
              <X className="size-8" />
            </button>
          </div>
          <div className="max-w-3xl w-full mx-auto flex flex-col items-center">
            <h2 className="font-display text-3xl mb-8 italic">Search our collection</h2>
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for kurtas, sarees..."
              className="w-full bg-transparent border-b-2 border-foreground/20 pb-4 text-2xl md:text-4xl font-display outline-none focus:border-gold transition-colors text-center mb-12 placeholder:opacity-30"
            />
            {searchQuery && (
              <div className="w-full overflow-y-auto max-h-[50vh] flex flex-col gap-4">
                {searchResults.length > 0 ? (
                  searchResults.map(product => (
                    <div
                      key={product.id}
                      onClick={() => handleSearchNavigate(product.id)}
                      className="flex items-center gap-6 p-4 hover:bg-foreground/5 cursor-pointer transition-colors border border-transparent hover:border-foreground/10"
                    >
                      <img src={product.image} alt={product.title} className="size-20 object-cover bg-sand" />
                      <div className="flex-1 text-left">
                        <h4 className="font-display text-xl">{product.title}</h4>
                        <p className="font-mono text-[10px] uppercase text-foreground/50">{product.category.replace('-', ' ')}</p>
                      </div>
                      <p className="font-mono text-xs">₹ {product.price}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-foreground/50 italic font-display text-xl">No products found.</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <Breadcrumbs />

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-foreground text-ivory/70 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h2 className="font-display text-3xl text-ivory mb-6"> your brand</h2>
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
              <li><Link to="/kurtas" className="hover:text-gold transition-colors">Kurtas</Link></li>
              <li><Link to="/sarees" className="hover:text-gold transition-colors">Sarees</Link></li>
              <li><Link to="/kids" className="hover:text-gold transition-colors">Kids</Link></li>
              <li><Link to="/new-arrivals" className="hover:text-gold transition-colors">New Arrivals</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory mb-4">Support</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><a href="#" className="hover:text-gold transition-colors">Shipping &amp; Returns</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Size Guide</a></li>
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
          <p>© 2026 brand. All rights reserved.</p>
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
