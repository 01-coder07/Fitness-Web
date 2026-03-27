import React from 'react'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import About from './component/About'
import Services from './component/Services'
import Preferences from './component/Preferences'
import Subscriptions from './component/Subscriptions'

function App() {
  return (
    <div className='flex bg-[#0d0d0d] min-h-screen justify-center'>
      <div className='w-[90%] max-w-6xl mt-6'>
      <Navbar />
      <Hero />
      <About />
      <Services/>
      <Preferences />
      <Subscriptions />
      </div>
    </div>
  )
}

export default App
