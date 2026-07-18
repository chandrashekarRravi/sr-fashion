import { useParams, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Heart, ShoppingBag, Star, Truck, RefreshCcw } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ProductDetails() {
  const { id } = useParams();
  const { products, wishlist, toggleWishlist, addToCart } = useShop();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const found = products.find(p => p.id === id);
    setProduct(found);
  }, [id, products]);

  if (!product) {
    return (
      <div className="py-32 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <h2 className="font-display text-3xl mb-4">Product Not Found</h2>
        <Link to="/" className="text-[10px] font-mono uppercase tracking-[0.2em] border-b border-foreground/30 pb-1 hover:border-gold hover:text-gold transition-colors">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 animate-fade-up">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-[3/4] bg-sand w-full relative">
            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
            {product.badge && (
              <div className="absolute top-6 left-6 text-[10px] font-mono uppercase tracking-widest text-maroon bg-ivory/95 px-3 py-1.5">
                {product.badge}
              </div>
            )}
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div className="aspect-square bg-sand opacity-50 cursor-not-allowed"></div>
            <div className="aspect-square bg-sand opacity-50 cursor-not-allowed"></div>
            <div className="aspect-square bg-sand opacity-50 cursor-not-allowed"></div>
            <div className="aspect-square bg-sand opacity-50 cursor-not-allowed"></div>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-gold mb-4">{product.category.replace('-', ' ')}</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">{product.title}</h1>
          <p className="font-mono text-xl opacity-80 mb-6">₹ {product.price.toLocaleString()}</p>
          
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
            <div className="flex text-gold">
              {[1,2,3,4,5].map(star => (
                <Star key={star} className={`size-4 ${star <= Math.round(product.rating) ? 'fill-gold' : 'fill-foreground/20 text-transparent'}`} />
              ))}
            </div>
            <span className="text-sm font-sans text-foreground/60">{product.reviews} reviews</span>
          </div>

          <p className="text-foreground/70 leading-relaxed font-sans text-base mb-10">
            {product.description}
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-foreground text-ivory py-5 text-[11px] font-mono uppercase tracking-[0.2em] hover:bg-gold transition-colors flex justify-center items-center gap-3"
            >
              <ShoppingBag className="size-4" /> Add to Bag
            </button>
            <button 
              onClick={() => toggleWishlist(product.id)}
              className={`px-8 border py-5 text-[11px] font-mono uppercase tracking-[0.2em] transition-colors flex justify-center items-center gap-3 ${wishlist.includes(product.id) ? 'border-maroon text-maroon bg-maroon/5' : 'border-border text-foreground hover:border-foreground'}`}
            >
              <Heart className={`size-4 ${wishlist.includes(product.id) ? 'fill-maroon' : ''}`} /> 
              {wishlist.includes(product.id) ? 'Saved' : 'Wishlist'}
            </button>
          </div>

          {/* Details */}
          <div className="space-y-6 pt-8 border-t border-border">
            <div className="flex items-start gap-4">
              <Truck className="size-5 text-foreground/50 mt-0.5" />
              <div>
                <h4 className="font-display text-lg mb-1">Complimentary Shipping</h4>
                <p className="text-sm text-foreground/60 font-sans">Delivered in 3-5 business days across India.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <RefreshCcw className="size-5 text-foreground/50 mt-0.5" />
              <div>
                <h4 className="font-display text-lg mb-1">14-Day Returns</h4>
                <p className="text-sm text-foreground/60 font-sans">Not quite right? Return it within 14 days for a full refund.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
