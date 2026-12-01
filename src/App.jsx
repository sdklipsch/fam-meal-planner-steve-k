import { Routes, Route } from 'react-router'
import Header from './components/layout/Header'
import Home from './components/pages/Home'
import BrowseMeals from './components/pages/BrowseMeals'
import Footer from './components/layout/Footer'

function App() {

  return (
    <>
    <div className="app-layout">
      <Header />
  
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browsemeals" element={<BrowseMeals />} />
        </Routes>
      </main>
    </div>
      <Footer />
    
    </>
  )
}

export default App
