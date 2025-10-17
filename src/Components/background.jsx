import React from 'react'

const background = () => {
  return (
   <>
   <div className='fixed z-[2] w-full h-screen'>
    <div className='absolute top-[5%] text-xl py-10 font-semibold text-zinc-600 w-full flex justify-center'>Documents</div>
   <h1 className='absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-[14vw] leading-none tracking-tighter text-zinc-900 font-semibold'>Docs.</h1>
   </div>
   
   </>
  )
}

export default background
