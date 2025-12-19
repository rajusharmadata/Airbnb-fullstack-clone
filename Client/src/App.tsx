import React from 'react'
import Home from './pages/Home'
import {Routes, Route} from 'react-router-dom'
import Listingcomponent from './components/Listingcomponent'
const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/listing/:id' element={<Listingcomponent/>}/>
    </Routes>

  )
}

export default App