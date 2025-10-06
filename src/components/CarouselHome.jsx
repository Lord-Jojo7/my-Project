import React from 'react'
import { Carousel } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'

export default function CarouselHome({ items }) {
  const nav = useNavigate()
  const { currentUser } = useApp()

  function handleBook(itemId) {
    if (!currentUser) {
      nav('/login')
    } else {
      nav(`/facilities/${itemId}`)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto my-8 rounded shadow overflow-hidden">
      <Carousel showThumbs={false} infiniteLoop transitionTime={500} autoPlay emulateTouch showStatus={false} showIndicators={true}> 
        {items.map(item => (
          <div key={item.id} className="relative w-full h-[350px] md:h-[500px] flex flex-col justify-center items-center">
            <img
              src={item.image}
              alt="Facility"
              className="object-cover w-full h-full"
              style={{ minHeight: 0, minWidth: 0 }}
            />
            <div className="absolute left-1/2 bottom-8 -translate-x-1/2 p-4 rounded shadow-lg text-center">
              <button onClick={() => handleBook(item.id)} className="px-6 py-2 bg-orange-500 text-white rounded text-lg hover:bg-opacity-60 transition-all duration-300">Book Now</button>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  )
}
