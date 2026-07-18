import { useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Heart, Star, ShoppingBag, Eye } from 'lucide-react';
import { useState } from 'react';
import QuickViewModal from '../components/QuickViewModal';
import { Link } from 'react-router-dom';

export default function Collection() {
  const { category } = useParams();
  const { products, wishlist, toggleWishlist, addToCart } = useShop();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // If no category is specified, show all, otherwise filter
  const displayProducts = category 
    ? products.filter(p => p.category === category)
    : products;

  const title = category ? category.replace('-', ' ') : 'All Collections';

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto min-h-[60vh]">
      <div className="flex items-center justify-between mb-12">
        <h1 className="font-display text-4xl md:text-5xl capitalize">{title}</h1>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/50">{displayProducts.length} Products</span>
      </div>

      {displayProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-display text-2xl italic text-foreground/50">No products found in this collection.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayProducts.map((product) => (
            <article key={product.id} className="group flex flex-col">
              <div className="relative aspect-[3/4] overflow-hidden bg-sand mb-4 cursor-pointer">
                <Link to={`/product/${product.id}`} className="absolute inset-0 z-10"></Link>
                <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                
                {product.badge && (
                  <div className="absolute top-3 left-3 z-20 text-[9px] font-mono uppercase tracking-widest text-maroon bg-ivory/95 px-2 py-1">
                    {product.badge}
                  </div>
                )}
                
                <button 
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product.id); }}
                  aria-label="Add to wishlist" 
                  className={`absolute top-3 right-3 z-20 size-8 grid place-items-center transition-colors rounded-sm ${wishlist.includes(product.id) ? 'bg-maroon text-ivory' : 'bg-ivory text-foreground/70 hover:text-maroon'}`}
                >
                  <Heart className={`size-3.5 ${wishlist.includes(product.id) ? 'fill-ivory' : ''}`} />
                </button>

                <div className="absolute bottom-3 inset-x-3 z-20 flex gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <button 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setQuickViewProduct(product); }}
                    className="flex-1 bg-ivory/95 text-foreground py-3 text-[9px] font-mono uppercase tracking-[0.2em] hover:bg-foreground hover:text-ivory transition-colors flex items-center justify-center gap-2"
                  >
                    <Eye className="size-3" /> Quick
                  </button>
                  <button 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); }}
                    className="flex-[2] bg-[#2a2624] text-ivory py-3 text-[9px] font-mono uppercase tracking-[0.2em] hover:bg-maroon transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="size-3" /> Add
                  </button>
                </div>
              </div>
              <h4 className="font-display text-lg text-foreground/80 mb-1">
                <Link to={`/product/${product.id}`} className="hover:text-gold transition-colors">{product.title}</Link>
              </h4>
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
      )}

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
}
