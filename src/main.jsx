import { StrictMode } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import About from './pages/About.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<App/>} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer/>
    </Router>
  </StrictMode>,
)
