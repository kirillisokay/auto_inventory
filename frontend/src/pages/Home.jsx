import Card from "../components/card"
import { useState, useEffect } from 'react'
import Cars from '../assets/cars.jpg'
import CarsDealers from '../assets/cars_dealers.jpg'
import CarsManufacturers from '../assets/cars_manufacturers.png'
import useFetch from '../hooks/fetcher'

function Home() {
  const { data:cars } = useFetch('/api/cars/count')
  const { data:dealers } = useFetch('/api/dealers/count')
  const { data:manufacturers } = useFetch('/api/manufacturers/count')


  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          title="Cars"
          description={`List of all ${cars?.count ?? 0} cars you can find here.`}
          src={Cars}
          link_to={'all_cars'}
        />
        <Card
          title="Dealers"
          description={`List of all ${dealers?.count ?? 0} dealers you can find here.`}
          src={CarsDealers}
          link_to={'all_dealers'}
        />
        <Card
          title="Manufacturers"
          description={`List of all ${manufacturers?.count ?? 0} manufacturers you can find here.`}
          src={CarsManufacturers}
          link_to={'all_manufacturers'}
        />
      </div>
    </section>
  )
}

export default Home
