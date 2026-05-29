import About from "./Components/About"
import Contact from "./Components/Contact"
import Footer from "./Components/Footer"
import Hero from "./Components/Hero"
import Nav from "./Components/Nav"
import Services from "./Components/Services"
import Gallery from "./Components/Gallery"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import WeddingPhotoPage from "./PhotoComponents/WeddingPhotoPage"


const App = () => {
  return (

    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gallery/:categorySlug" element={<WeddingPhotoPage />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />

    </Router>
  )
}

export default App
