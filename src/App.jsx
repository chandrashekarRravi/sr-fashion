import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Collection from './pages/Collection'
import Profile from './pages/Profile'
import ProductDetails from './pages/ProductDetails'
import Gallery from './pages/Gallery'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
// import About from './pages/About'
// import Contact from './pages/Contact'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        {/* <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} /> */}
        <Route path="/:category" element={<Collection />} />
      </Routes>
    </Layout>
  )
}

export default App
