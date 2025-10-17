import React, { useRef } from 'react'
import Card from './Card'

const Foreground = () => {
  const ref=useRef(null);
  const data=[
    {desc:"Lorem ipsum, dolor sit amet consectetur adipisicing elit.", filesize:".9mb", close:false, tag:{isopen:true,tagtitle:"Upload Now",tagcolor:"blue"}},
     {desc:"Lorem ipsum, dolor sit amet consectetur adipisicing elit.", filesize:".9mb", close:false, tag:{isopen:true,tagtitle:"Download Now",tagcolor:"green"}},
      {desc:"Lorem ipsum, dolor sit amet consectetur adipisicing elit.", filesize:".9mb", close:true, tag:{isopen:false,tagtitle:"Download Now",tagcolor:"green"}}
  ];
  return (
    <div ref={ref} className='z-[3] top-0 left-0 fixed w-full h-full flex gap-10 flex-wrap p-5'>
       {data.map((item,idx)=>(
        <Card data={item} ref={ref}/>
       ))}   
     
    </div>
  )
}

export default Foreground
