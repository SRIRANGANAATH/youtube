import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import './index.css'
import Home from './home.jsx'
import Sports from './pages/sports.jsx'
import Entertainment from './pages/entertainment.jsx'
import Gaming from './pages/gaming.jsx'
import Music from './pages/music.jsx'
// import Login from './pages/Login/Login.jsx'
// import News from './pages/News/News.jsx'
// import Tech from './pages/Technology/Tech.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Sports' element={<Sports />} />
        <Route path='/Entertainment' element={<Entertainment />} />
        <Route path='/Gaming' element={<Gaming />} />
        <Route path='/Music' element={<Music />} />
      </Routes>
    </Router>
  </StrictMode>
)