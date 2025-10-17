import React from 'react'
import { MdInsertPageBreak } from "react-icons/md";
import { HiOutlineDownload } from "react-icons/hi";
import { RiCloseCircleFill } from "react-icons/ri";
import {motion} from 'motion/react'
const Card = ({ data,ref }) => {
  return (
    <motion.div
    drag
    dragConstraints={ref}
    whileDrag={{scale:1.2}}
    dragElastic={0.2}
    dragTransition={{bounceStiffness:600,bounceDamping:20}}
    className='relative flex-shrink-0 w-60 h-72 rounded-[45px] bg-zinc-900/90 text-white px-5 py-10 overflow-hidden'>
      <MdInsertPageBreak />
      <p className='font-semibold mt-5 text-sm leading-tight'>{data.desc}</p>
      <div className='footer bottom-0 absolute w-full left-0'>
        <div className='flex items-center px-8 py-3 justify-between mb-3'>
          <h5>{data.filesize}</h5>
          <span className='w-7 h-7 bg-zinc-600 flex rounded-full items-center justify-center'>
            {data.close ? <RiCloseCircleFill /> : <HiOutlineDownload size=".9em" color='#fff' />}

          </span>
        </div>
        {
          data.tag.isopen && (<div className={`tag w-full py-4 ${data.tag.tagcolor === "blue" ? "bg-blue-600" :"bg-green-600"} flex items-center justify-center`}>
            <h3 className='text-xs font-semibold'>{data.tag.tagtitle}</h3>
          </div>

          )
            }

      </div>
    </motion.div>
  )
}

export default Card
