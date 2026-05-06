import './css/App.css'
import NavBar from './Components/NavBar'
import Favorites from './Pages/Favorites'
import Home from './Pages/Home'
import {Routes, Route} from "react-router-dom"
import { MovieProvider } from './Context/MovieContext'

///////// Use VPN For TMDB API LOADING///////
function App() {

  return (
    <MovieProvider>
    <NavBar/>
    <main className='main-content'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/favorites' element={<Favorites />} />
      </Routes>
    </main>
    </MovieProvider>
  )
}

export default App
