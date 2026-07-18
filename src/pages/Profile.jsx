import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, login, logout } = useShop();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      login(formData);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-sand p-10 border border-border text-center animate-fade-up">
          <div className="size-20 bg-gold/10 text-gold rounded-full flex items-center justify-center text-3xl font-display mx-auto mb-6">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h2 className="font-display text-3xl mb-2">Welcome, {user.name}</h2>
          <p className="font-mono text-xs opacity-70 mb-10">{user.email}</p>
          
          <div className="space-y-4">
            <button className="w-full border border-border py-4 text-[10px] font-mono uppercase tracking-widest hover:border-foreground transition-colors">
              Order History
            </button>
            <button className="w-full border border-border py-4 text-[10px] font-mono uppercase tracking-widest hover:border-foreground transition-colors">
              Account Settings
            </button>
            <button 
              onClick={handleLogout}
              className="w-full bg-foreground text-ivory py-4 text-[10px] font-mono uppercase tracking-widest hover:bg-maroon transition-colors mt-8"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-sand p-10 border border-border animate-fade-up">
        <div className="text-center mb-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-gold mb-4 block">The Inner Circle</span>
          <h2 className="font-display text-4xl mb-4">Create Account</h2>
          <p className="text-sm text-foreground/60">Join to save your wishlist and checkout faster.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block font-mono text-[10px] uppercase tracking-widest mb-2">Full Name</label>
            <input 
              type="text" 
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full bg-transparent border-b border-foreground/20 pb-2 outline-none focus:border-foreground transition-colors font-display text-lg"
            />
          </div>
          <div>
            <label htmlFor="email" className="block font-mono text-[10px] uppercase tracking-widest mb-2">Email Address</label>
            <input 
              type="email" 
              id="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full bg-transparent border-b border-foreground/20 pb-2 outline-none focus:border-foreground transition-colors font-display text-lg"
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-foreground text-ivory py-4 text-[10px] font-mono uppercase tracking-widest hover:bg-gold transition-colors mt-8"
          >
            Create Profile
          </button>
        </form>
      </div>
    </div>
  );
}
