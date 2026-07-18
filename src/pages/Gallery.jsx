import { useShop } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'

// Pinterest-style masonry gallery — sarees + all products
const GALLERY_IMAGES = [
  { id: '4', src: 'https://picsum.photos/seed/gal1/800/1200', tall: true },
  { id: '1', src: 'https://picsum.photos/seed/gal2/800/800', tall: false },
  { id: '2', src: 'https://picsum.photos/seed/gal3/800/1200', tall: true },
  { id: '5', src: 'https://picsum.photos/seed/gal4/800/800', tall: false },
  { id: '3', src: 'https://picsum.photos/seed/gal5/800/1200', tall: true },
  { id: '6', src: 'https://picsum.photos/seed/gal6/800/800', tall: false },
  { id: '7', src: 'https://picsum.photos/seed/gal7/800/1200', tall: true },
  { id: '8', src: 'https://picsum.photos/seed/gal8/800/800', tall: false },
  { id: '4', src: 'https://picsum.photos/seed/gal9/800/1200', tall: true },
  { id: '2', src: 'https://picsum.photos/seed/gal10/800/800', tall: false },
  { id: '1', src: 'https://picsum.photos/seed/gal11/800/800', tall: false },
  { id: '5', src: 'https://picsum.photos/seed/gal12/800/1200', tall: true },
]

export default function Gallery() {
  const { products, wishlist, toggleWishlist, addToCart } = useShop()
  const navigate = useNavigate()

  const getProduct = (id) => products.find(p => p.id === id)

  return (
    <div className="py-16 px-4 md:px-8 max-w-screen-2xl mx-auto">
      <div className="text-center mb-14">
        <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-gold mb-4 block">The 20% · Rare Acquisitions</span>
        <h1 className="font-display text-5xl md:text-6xl italic mb-4">Saree Gallery</h1>
        <p className="text-foreground/60 font-sans text-sm max-w-lg mx-auto">
          Six yards of heritage, curated for the modern woman. Tap to explore.
        </p>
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
  )
}
