import { X, Heart, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

export default function QuickViewModal({ product, onClose }) {
  const { wishlist, toggleWishlist, addToCart } = useShop();

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-up">
      <div className="bg-background max-w-4xl w-full flex flex-col md:flex-row relative border border-border shadow-2xl overflow-hidden max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 size-8 bg-ivory/80 backdrop-blur-md rounded-full grid place-items-center text-foreground hover:bg-foreground hover:text-ivory transition-colors"
        >
          <X className="size-4" />
        </button>

        <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-[600px] bg-sand relative">
          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
          {product.badge && (
            <div className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest text-maroon bg-ivory/95 px-3 py-1.5">
              {product.badge}
            </div>
          )}
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col overflow-y-auto">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold mb-4">{product.category.replace('-', ' ')}</p>
          <h2 className="font-display text-3xl md:text-4xl mb-4">{product.title}</h2>
          <p className="font-mono text-sm opacity-80 mb-8">₹ {product.price.toLocaleString()}</p>
          
          <p className="text-foreground/70 leading-relaxed font-sans text-sm md:text-base mb-10">
            {product.description}
          </p>

          <div className="mt-auto space-y-4">
            <button 
              onClick={() => { addToCart(product); onClose(); }}
              className="w-full bg-foreground text-ivory py-4 text-[11px] font-mono uppercase tracking-[0.2em] hover:bg-gold transition-colors flex justify-center items-center gap-2"
            >
              <ShoppingBag className="size-4" /> Add to Bag
            </button>
            <div className="flex gap-4">
              <button 
                onClick={() => toggleWishlist(product.id)}
                className={`flex-1 border py-4 text-[11px] font-mono uppercase tracking-[0.2em] transition-colors flex justify-center items-center gap-2 ${wishlist.includes(product.id) ? 'border-maroon text-maroon bg-maroon/5' : 'border-border text-foreground hover:border-foreground'}`}
              >
                <Heart className={`size-4 ${wishlist.includes(product.id) ? 'fill-maroon' : ''}`} /> 
                {wishlist.includes(product.id) ? 'Saved' : 'Wishlist'}
              </button>
              <Link 
                to={`/product/${product.id}`}
                className="flex-1 border border-border py-4 text-[11px] font-mono uppercase tracking-[0.2em] hover:border-foreground transition-colors flex justify-center items-center"
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
