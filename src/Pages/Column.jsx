import React from 'react'
import img from './images/Group 1017.png'
const Column = ({num, text}) => {
  return (
    <div>
      <div className="dived rounded-[10px] border border-[2px] border-[#FFFFFF] shadow shadow-gray-200 p-[20px] flex justify-between w-[1216px] items-center">
            <h1 className='text-[18px] text-[#2A79C2] font-bold '>Module {num} <span className='text-black'>{text}</span></h1>
            <button className='bg-transparent border-none'><img src={img} alt="" /></button>
      </div>
    </div>
  )
}

export default Column
