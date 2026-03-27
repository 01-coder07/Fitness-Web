import React from 'react'
import gymPic from "../assets/gym-photo.avif"

function About() {
  return (
    <section className='bg-[#0d0d0d] py-20 flex justify-center'>
      
      <div className='w-[90%] max-w-6xl bg-[#111] p-10 rounded-2xl'>


        <p className='text-orange-500 text-m mb-2'>About Us</p>

        <h1 className='text-3xl md:text-4xl font-bold text-white mb-4'>
          YOUR <span className="text-orange-500">FITNESS</span> JOURNEY STARTS HERE
        </h1>

        <p className='text-gray-400 text-2xl max-w-2xl leading-relaxed'>
          At FFL gym, we are dedicated to helping you unlock your full fitness potential. 
          With top-tier equipment, expert trainers, and a welcoming community, we provide 
          the perfect environment to push your limits and achieve your goals.
        </p>

        <div className='flex justify-between mt-10 flex-wrap gap-6'>

          <div className='flex flex-col items-center'>
            <h1 className='text-3xl font-bold text-white'>
              12<span className='text-orange-500'>+</span>
            </h1>
            <p className='text-gray-400 text-xs mt-2'>Years of Excellence</p>
          </div>

          <div className='flex flex-col items-center'>
            <h1 className='text-3xl font-bold text-white'>
              27K<span className='text-orange-500'>+</span>
            </h1>
            <p className='text-gray-400 text-xs mt-2'>Members</p>
          </div>

          <div className='flex flex-col items-center'>
            <h1 className='text-3xl font-bold text-white'>
              60<span className='text-orange-500'>+</span>
            </h1>
            <p className='text-gray-400 text-xs mt-2'>Weekly Classes</p>
          </div>

          <div className='flex flex-col items-center'>
            <h1 className='text-3xl font-bold text-white'>
              117<span className='text-orange-500'>+</span>
            </h1>
            <p className='text-gray-400 text-xs mt-2'>Expert Trainers</p>
          </div>

        </div>

        <div className='mt-10 overflow-hidden rounded-xl'>
          <img 
            src={gymPic} 
            alt="" 
            className='w-full h-[300px] object-cover'
          />
        </div>

      </div>
    </section>
  )
}

export default About