import { useShop } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'

// Pinterest-style masonry gallery — using only local collection images
const GALLERY_IMAGES = [
  { id: '4',  src: '/Collections/Sarees/1.jpg',  tall: true  },
  { id: '1',  src: '/Collections/kurtas/1.jpg',  tall: false },
  { id: '9',  src: '/Collections/Sarees/3.jpg',  tall: true  },
  { id: '5',  src: '/Collections/Sarees/2.jpg',  tall: false },
  { id: '2',  src: '/Collections/kurtas/2.jpg',  tall: true  },
  { id: '6',  src: '/Collections/Kids/1.jpg',    tall: false },
  { id: '10', src: '/Collections/Sarees/4.jpg',  tall: true  },
  { id: '3',  src: '/Collections/kurtas/3.jpg',  tall: false },
  { id: '7',  src: '/Collections/kurtas/4.jpg',  tall: true  },
  { id: '11', src: '/Collections/Kids/2.jpg',    tall: false },
  { id: '8',  src: '/Collections/kurtas/5.jpg',  tall: false },
  { id: '12', src: '/Collections/Kids/3.jpg',    tall: true  },
]

export default function Gallery() {
  const { products, wishlist, toggleWishlist, addToCart } = useShop()
  const navigate = useNavigate()

  const getProduct = (id) => products.find(p => p.id === id)

  return (
    <div>
      {/* ─── HERO ─── */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="/Collections/Sarees/1.jpg"
            alt="SR Fashion Gallery"
            className="w-full h-full object-cover scale-105"
            style={{ objectPosition: 'center 30%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>
        <div className="relative text-center text-white px-6 max-w-3xl animate-fade-up">
          <span className="font-mono text-[10px] uppercase tracking-[0.5em] mb-5 block text-white/70">
            The 20% · Rare Acquisitions
          </span>
          <h1 className="font-display text-5xl md:text-7xl italic mb-5 leading-tight">
            The Collection Gallery
          </h1>
          <p className="font-sans text-white/70 text-sm md:text-base max-w-lg mx-auto">
            Six yards of heritage, handcrafted kurtas & festive kidswear — curated for the modern wardrobe. Tap to explore.
          </p>
        </div>
        {/* Decorative bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ─── GALLERY GRID ─── */}
      <div className="py-12 px-4 md:px-8 max-w-screen-2xl mx-auto">
        {/* Category Filter Label */}
        <div className="flex items-center gap-4 mb-10">
          <div className="h-px flex-1 bg-border" />
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-foreground/50">All Collections</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Masonry grid — CSS columns */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-0">
          {GALLERY_IMAGES.map(({ id, src, tall }, idx) => {
            const product = getProduct(id)
            const liked = wishlist.includes(id)
            return (
              <div
                key={idx}
                className="break-inside-avoid mb-4 group relative overflow-hidden bg-sand cursor-pointer"
                onClick={() => navigate(`/product/${id}`)}
              >
                <img
                  src={src}
                  alt={product?.title ?? 'Gallery item'}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${tall ? 'aspect-[3/4]' : 'aspect-square'}`}
                />

                {/* Overlay — desktop hover / always visible on mobile */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 max-md:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
                  {/* Like */}
                  <div className="flex justify-end">
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(id) }}
                      className={`size-8 rounded-full grid place-items-center transition-colors ${liked ? 'bg-maroon text-ivory' : 'bg-ivory/90 text-foreground hover:bg-maroon hover:text-ivory'}`}
                    >
                      <Heart className={`size-3.5 ${liked ? 'fill-ivory' : ''}`} />
                    </button>
                  </div>

                  {/* Bottom info + bag */}
                  <div>
                    {product && (
                      <p className="text-ivory font-display text-sm leading-tight mb-2">{product.title}</p>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); if (product) addToCart(product) }}
                      className="w-full bg-ivory text-foreground py-2 text-[9px] font-mono uppercase tracking-widest flex items-center justify-center gap-1 hover:bg-gold hover:text-ivory transition-colors"
                    >
                      <ShoppingBag className="size-3" /> Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
