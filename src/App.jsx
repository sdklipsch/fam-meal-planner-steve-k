import { Routes, Route } from 'react-router'
import Header from './components/layout/Header'
import Home from './pages/Home'
import BrowseMeals from './pages/BrowseMeals/BrowseMeals'
import RecipeDetail from './pages/RecipeDetails/RecipeDetail'
import Favorites from "./pages/Favorites"
import WeeklyPlan from "./pages/WeeklyPlan"
import AboutPage from "./pages/AboutPage"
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
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/weekly-plan" element={<WeeklyPlan />} />
          <Route path="/aboutpage" element={<AboutPage />} />
        </Routes>
      </main>
    </div>
      <Footer />
    
    </>
  )
}

export default App;