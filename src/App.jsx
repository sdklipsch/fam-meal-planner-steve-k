import { Routes, Route } from 'react-router'
import Header from './components/layout/Header'
import Home from './pages/Home'
import BrowseMeals from './pages/BrowseMeals/BrowseMeals'
import RecipeDetail from './pages/RecipeDetails/RecipeDetail'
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
          <Route path="/recipe/:id" element={<RecipeDetail />} />
        </Routes>
      </main>
    </div>
      <Footer />
    
    </>
  )
}

export default App;