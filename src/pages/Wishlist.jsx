import { useShop } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import { Heart, Trash2, ShoppingBag } from 'lucide-react'

export default function Wishlist() {
  const { products, wishlist, toggleWishlist, addToCart } = useShop()
  const navigate = useNavigate()
  const liked = products.filter(p => wishlist.includes(p.id))

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto min-h-[60vh]">
      <div className="flex items-center justify-between mb-12">
        <h1 className="font-display text-4xl md:text-5xl">Wishlist</h1>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/50">{liked.length} Items</span>
      </div>

      {liked.length === 0 ? (
        <div className="text-center py-24">
          <Heart className="size-10 mx-auto mb-6 text-foreground/20" />
          <p className="font-display text-2xl italic text-foreground/50 mb-8">Your wishlist is empty.</p>
          <button onClick={() => navigate('/')} className="font-mono text-[10px] uppercase tracking-widest border-b border-foreground/30 pb-1 hover:text-gold hover:border-gold transition-colors">
            Discover the Collection
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {liked.map(product => (
            <article key={product.id} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-sand mb-4 cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <button
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id) }}
                  className="absolute top-3 right-3 size-8 bg-maroon text-ivory grid place-items-center rounded-sm hover:bg-foreground transition-colors"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
              <h3 className="font-display text-lg mb-1">{product.title}</h3>
              <p className="font-mono text-[10px] opacity-70 mb-3">₹ {product.price.toLocaleString()}</p>
              <button
                onClick={() => addToCart(product)}
                className="w-full border border-foreground/20 py-3 text-[10px] font-mono uppercase tracking-widest hover:bg-foreground hover:text-ivory transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="size-3" /> Add to Bag
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
