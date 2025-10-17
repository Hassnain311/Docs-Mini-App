import React from 'react'
import Background from './Components/background'
import Foreground from './Components/Foreground'
const App = () => {
 
  return (

     <div className='bg-zinc-800 h-screen w-full relative'>
      <Background/>
      <Foreground/>
     </div>
    
  )
}

export default App
