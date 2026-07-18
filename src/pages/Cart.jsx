import { useShop } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import { ShoppingBag, Trash2 } from 'lucide-react'

export default function Cart() {
  const { cart, removeFromCart } = useShop()
  const navigate = useNavigate()

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="py-16 px-6 max-w-5xl mx-auto min-h-[60vh]">
      <h1 className="font-display text-4xl md:text-5xl mb-12">Your Bag</h1>

      {cart.length === 0 ? (
        <div className="text-center py-24">
          <ShoppingBag className="size-10 mx-auto mb-6 text-foreground/20" />
          <p className="font-display text-2xl italic text-foreground/50 mb-8">Your bag is empty.</p>
          <button onClick={() => navigate('/')} className="font-mono text-[10px] uppercase tracking-widest border-b border-foreground/30 pb-1 hover:text-gold hover:border-gold transition-colors">
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Items */}
          <div className="flex-1 divide-y divide-border">
            {cart.map((item, idx) => (
              <div key={idx} className="flex gap-6 py-6">
                <div
                  className="w-24 h-32 bg-sand overflow-hidden flex-shrink-0 cursor-pointer"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl mb-1">{item.title}</h3>
                  <p className="font-mono text-[10px] uppercase text-foreground/50 mb-3">{item.category.replace('-', ' ')}</p>
                  <p className="font-mono text-sm">₹ {item.price.toLocaleString()}</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-foreground/40 hover:text-maroon transition-colors self-start mt-1"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:w-80 bg-sand p-8 h-fit">
            <h2 className="font-display text-2xl mb-6">Order Summary</h2>
            <div className="space-y-3 mb-6 text-sm font-sans">
              <div className="flex justify-between">
                <span className="text-foreground/60">Subtotal ({cart.length} items)</span>
                <span>₹ {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/60">Shipping</span>
                <span className="text-gold font-mono text-[10px] uppercase">{total >= 5000 ? 'Free' : '₹ 299'}</span>
              </div>
            </div>
            <div className="border-t border-border pt-4 mb-8 flex justify-between font-display text-xl">
              <span>Total</span>
              <span>₹ {(total + (total >= 5000 ? 0 : 299)).toLocaleString()}</span>
            </div>
            <button className="w-full bg-foreground text-ivory py-4 text-[10px] font-mono uppercase tracking-widest hover:bg-gold transition-colors">
              Proceed to Checkout
            </button>
            <button onClick={() => navigate('/')} className="w-full text-center mt-4 font-mono text-[9px] uppercase tracking-widest text-foreground/50 hover:text-foreground transition-colors">
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
