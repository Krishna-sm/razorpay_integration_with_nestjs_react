import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage'
import SuccessPage from './pages/SuccessPage'
import FailedPage from './pages/FailedPage'
import Navbar from './components/Navbar'

const App = () => {
  return (
   <BrowserRouter>
   <Navbar/>
    <Routes>
      <Route  path='/' Component={HomePage} />
      <Route  path='/success' Component={SuccessPage} />
      <Route  path='failed' Component={FailedPage} />
    </Routes>
   </BrowserRouter>
  )
}

export default App