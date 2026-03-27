import React, { useCallback } from 'react'
import workout from "../assets/workout.webp"
import { useState } from 'react'

function Preferences() {
  const [activeId , setActiveId] = useState(null)

  const perks = [
    {
        id:1,
        perk:"State-of-the-Art Equipment" ,
        description:"Train with the latest, high-quality fitness machines and tools designed to maximize performance and safety. Our modern equipment ensures you get the most effective workout experience, whether you're a beginner or an advanced athlete."
    },
    {
        id:2,
        perk:"Expert Trainers" ,
        description:"Our certified trainers are here to guide you at every step of your fitness journey. With personalized workout plans and expert advice, they help you stay motivated, improve your technique, and achieve your goals faster and more efficiently."
    },
    {
        id:3,
        perk:"Wide Range of Classes" ,
        description:"From strength training and cardio to yoga and group fitness sessions, we offer a variety of classes to suit every fitness level and interest. You’ll never get bored and can always find something that fits your routine."
    },
    {
        id:4,
        perk:"Welcoming Community" ,
        description:"Be part of a supportive and motivating environment where everyone encourages each other. Our gym is more than just a place to work out — it's a community that keeps you inspired and consistent."
    },
  ]
  return (
    <section className='bg-[#0d0d0d] py-20 flex justify-center'>
      <div className='bg-[#111] rounded-xl p-10 w-[90%]'>
        <div>
        <p className='text-orange-600 mt-10 mb-4 text-xl'>Preference</p>
        <p className='text-white text-4xl font-bold'>Why Choose Us For Your <span className='text-orange-500'>Fitness </span><br /> Journey?</p>
        </div>
      <div className='flex gap-10 items-center mt-10'>
        <div className='w-1/2'>
        <img src={workout} alt="workout" className='rounded-2xl w-full object-cover h-120'/>
        </div>
        <ul className='w-1/2 flex flex-col gap-10'>
         {
         perks.map(benefit =>{
          return (
            <li key={benefit.id} className='bg-gray-800 p-4 text-white rounded-xl cursor-pointer'>
              <button className='w-full text-left p-4 text-white cursor-pointer text-2xl' 
              onClick={() => setActiveId(benefit.id)}>{benefit.perk}</button>
              {activeId === benefit.id && <p className='px-4 pb-4 text-xl text-orange-500'>{benefit.description}</p>} </li>
          )
        })}
        
        </ul>
        
          </div>
      </div>
    </section>
  )
}

export default Preferences
