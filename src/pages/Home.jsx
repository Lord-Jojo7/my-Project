import React from 'react'
import CarouselHome from '../components/CarouselHome'
import { useApp } from '../contexts/AppContext'
import HiredServicesCard from '../components/HiredServicesCard'

export default function Home() {
  const { facilities } = useApp();
  return (
    <div className="space-y-6">
      <CarouselHome items={facilities} />
      <div className="max-w-xl mx-auto">
        <HiredServicesCard />
      </div>
    </div>
  );
}
