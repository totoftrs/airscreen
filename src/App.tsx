
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { FlightPage } from './pages/FlightPage'
import { MediaPage } from './pages/MediaPage'
import { MediaPageDetail } from './pages/MediaDetailPage'
import { MusicPage } from './pages/MusicPage'
import { ServicesPage } from './pages/ServicesPage'
import { AccueilPage } from './pages/AccueilPage'
import { IFEPage } from './pages/IFEPage'
import { BlockedScreen } from './components/BlockedScreen'
import './App.css'
import { Layout } from './components/Layout'

function App() {

  return (
    <>
      <BlockedScreen message="Cette application est conçue pour tablette ou ordinateur en mode paysage." />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AccueilPage />} />
          <Route path='/ife' element={<IFEPage />} />
          <Route element={<Layout />}>
            <Route path='/accueil' element={<FlightPage />} />
            <Route path='/media' element={<MediaPage />} />
            <Route path='/media/:title' element={<MediaPageDetail />} />
            <Route path='/music' element={<MusicPage />} />
            <Route path='/services' element={<ServicesPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
