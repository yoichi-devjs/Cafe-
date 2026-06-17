import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import MenuPage from './pages/MenuPage'

function App() {
  const [activePage, setActivePage] = useState('home')

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header navigation stays at the top of the page */}
      <Header activePage={activePage} onNavigate={setActivePage} />

      {/* Main content changes based on the selected page */}
      <main className="flex-1">
        {activePage === 'home' && <HomePage />}
        {activePage === 'about' && <AboutPage />}
        {activePage === 'menu' && <MenuPage />}
      </main>

      {/* Footer is always visible at the bottom */}
      <Footer />
    </div>
  )
}

export default App
