import React from 'react'
import PT from "../assets/PT.webp";
import GT from "../assets/group_training.jpg";
import swimming from "../assets/swimming.jpg";




function Services() {
 
  const services = [
    {
        id:1,
        title:"Personal Training",
        image:PT,
    },
     {
        id:2,
        title:"Fitness Classes",
        image:GT,
    },
     {
        id:3,
        title:"Swimming Classes",
        image: swimming
    }
  ]

  return (
    <section className='bg-[#0d0d0d] py-20 flex justify-center '> 

       <div className='w-[90%] max-w-6xl bg-[#111] p-10 rounded-2xl'>
       <p className='text-orange-600 mb-5 text-xl'>Our Services</p>
       <div className='pb-10'>
        <p className='text-3xl font-bold text-white'>UNLEASH YOUR POTENTIAL: <span className='text-orange-500'>PREMIUM</span> <br /><span className='text-orange-500'>FITNESS SERVICES</span> TAILERED FOR YOU</p>
        <p className='mt-8 text-2xl text-white'>At FFL Gym , we offer personalized fitness services to help you reach your goals <br />From one-on-one training to high-energy classes and recovery sessiobs.we provide <br />everything you need to succeed in your fitness journey.</p>
       </div>

      <div className='w-[90%] mx-auto'>
        <ul className='flex list-none justify-between gap-6' >
        {services.map((service) =>{
            return (
                <li key={service.id} className='flex-1'>
                    <div className='relative rounded-2xl overflow-hidden group cursor-pointer'>
                        <img src={service.image} alt="" className='w-full h-60 object-cover group-hover:scale-110 transition duration-300'/>
                    <div className="absolute inset-0 bg-black/40"></div>

               <p className="absolute bottom-4 left-4 text-white text-lg font-semibold">{service.title}</p>
                    </div>
               </li>
            )
        })}
        </ul>

      </div>
       </div>

    </section>
  )
}

export default Services
