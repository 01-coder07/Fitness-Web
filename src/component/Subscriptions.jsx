import React from 'react'

function Subscriptions() {
    const plans = [
  {
    id: 1,
    name: "Basic",
    price: "$25",
    forWhom:"Essential package for regular workouts",
    features: [
      "Unlimited access to the gym",
      "1 free group class per month",
      "Free access to relaxation areas"
    ]
  },
  {
    id: 2,
    name: "Standard",
    price: "$35",
    forWhom:"Extended package for Comprehensive Training",
    highlight: true,
    features: [
      "Unlimited access to the gym",
      "3 free group classes per month",
      "Free access to relaxation areas and sauna"
    ]
  },
  {
    id: 3,
    name: "Premium",
    price: "$45",
     forWhom:"Deluxe package with  maximum benefits",
    features: [
      "Unlimited access to the gym",
      "Unlimited group classes",
      "2 personal training sessions",
      "Access to sauna and pool"
    ]
  }
];
  return (
    <section className='bg-[#0d0d0d] p-20 flex justify-center'>
      <div className='w-[90%] max-w-6xl bg-[#111] p-10 rounded-2xl'>
       <div className='p-0'>
        <p className='text-orange-600 font-bold mb-10'>Subscriptions</p>
        <p className='text-white mb-10 text-4xl'>Flexible <span className='text-orange-700' >Plans</span> For Every Goal</p>
       </div>
       <div className='flex gap-6'>
        {
        plans.map(plan =>{
            return (
            <div key={plan.id} className={`rounded-2xl p-6 w-3xl ${plan.highlight ? "bg-orange-500":"bg-gray-600"} flex flex-col justify-between`}>
            <h2 className='text-center text-white text-2xl mb-7 font-bold'>{plan.name}</h2>
            <p className='text-white'><span className='text-5xl text-white font-bold'>{plan.price}</span>/monthly</p>
            <p className='text-white'>{plan.forWhom}</p>
            <p className='text-white mt-5'>WHAT YOU GET</p>
              <ul>
               {plan.features.map((feature,index)=>{
                return (
                 <li key={index} className='flex items-center gap-2 text-white'><span className='text-green-600'>✔</span>{feature}</li>
                )
                })}
              </ul>
              <div className='flex justify-center'>
              <button className={`mt-10 cursor-pointer px-16 py-3 rounded-lg font-semibold text-white  text-center transition-all duration-300 ${plan.id == 2 ? "bg-orange-400 hover:bg-orange-600" : "bg-gray-900 hover:bg-gray-700"}`}>Get Started </button>
              </div>
            </div>
            )
        })}
       </div>
      </div>
    </section>
  )
}

export default Subscriptions
