import React from 'react'
import { dummyTestimonial } from '../../assets/assets'

const Testimonials = () => {
  return (
    <div className='pb-14 px-8 md:px-0 text-center'>
      <h2 className='text-3xl font-medium text-gray-800'>Testimonials</h2>
      <p className='md:text-base text-gray-500 mt-3'>Hear from our learners as they share their journeys of transformation, 
        success, and how our <br /> platform has made a difference in their lives.
      </p>
       <div className='mt-5 sm:m-12 md:m-16'>
        {dummyTestimonial.map((testimonial,index)=>(
          <div key={index} className='text-sm text-left m-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border border-gray-500/30 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5 overflow-hidden'>
             
          <div className='flex items-center gap-4 px-5 py-4 bg-blue-200'>
            <img className='h-12 w-12 rounded-full' src={testimonial.image } alt="" />

            <h1 className='text-gray-800 text-lg font-medium'>{testimonial.name}
            </h1>
            <p className=' text-gray-800'>{testimonial.role}
            </p>
          </div>

          <div className='p-5 pb-7'>
            <div className='flex gap-0.5'>
            {[...Array(5).map((_,i)=>(
              <img className='h-5' key={i} src={i<Math.floor(calculateRating(course))? assets.star : assets.star_blank} alt='star'/> 
            ))]}
          </div>

          <p className='text-gray-500 mt-5'>{testimonial.feedback}</p>
          <a href="#" className='text-blue-500 underline '>Read More</a>
          </div>
        </div>))}
       </div>

    </div>
  )
}

export default Testimonials