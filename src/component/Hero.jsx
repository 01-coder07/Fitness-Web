import React from 'react'
import play from "../assets/play.avif"
import athlete from "../assets/athlete.avif"

function Hero() {
  return (
    <div className='w-full flex justify-center mt-10'>

  <div className='w-[90%] max-w-6xl rounded-3xl overflow-hidden relative'>

    {/* 🔥 BETTER GRADIENT */}
    <div className='absolute inset-0 bg-gradient-to-r 
                    from-[#ff5a00] via-[#1a0a00] to-black'></div>

    {/* 🔥 DARK OVERLAY (depth) */}
    <div className='absolute inset-0 bg-black/40'></div>

    {/* CONTENT */}
    <div className='relative z-10 flex items-center justify-between p-10'>

      {/* LEFT */}
      <div className='text-white max-w-lg'>
        <h1 className='text-5xl font-bold leading-tight'>
          Push Your <br /> Limits with Us
        </h1>

        <p className='text-gray-300 mt-4'>
          From beginner to advanced, experience workouts designed
          to help you achieve peak performance.
        </p>

        <div className='flex items-center gap-4 mt-6'>
          <button className='bg-orange-500 px-6 py-3 rounded-full'>
            Join Now
          </button>

          <div className='flex items-center gap-2'>
            <img src={play} className='w-8' />
            <span>Watch Video</span>
          </div>
        </div>

        {/* TAGS */}
        <div className='flex flex-wrap gap-3 mt-8'>
          {["Personal Training","Strength","Group Classes","Swimming","Cardio Equipment","Functional Workouts"]
            .map((item,i)=>(
              <span key={i} className='border border-white/30 px-4 py-1 rounded-full text-sm'>
                {item}
              </span>
          ))}
        </div>
      </div>

      {/* 🔥 IMAGE WITH BLENDING */}
      <div className='relative'>
        <img 
          src={athlete} 
          className='w-[420px] mix-blend-lighten opacity-90 rounded-xl'
        />
      </div>

    </div>
  </div>
</div>
  )
}

export default Hero