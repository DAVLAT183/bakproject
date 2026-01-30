import Image from 'next/image'
import React from 'react'

const page = () => {
  return (
    <div>
       <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/bg.jpg')] bg-cover bg-center opacity-40" />

      <header className="relative z-10 flex justify-between items-center px-12 py-6 text-sm uppercase tracking-widest">
        <div className="font-serif text-lg">Cafe Regina</div>
        <nav className="flex gap-8 text-gray-300">
          <span>Home</span>
          <span>Drinks</span>
          <span>Small Hunger</span>
          <span>Suggestions</span>
          <span>Photos</span>
          <span>About Us</span>
          <span>Contact US</span>
        </nav>
      </header>

      <div className="relative z-10 grid grid-cols-12 gap-6 px-12 mt-10 items-center">
        <div className="col-span-3">
          <Image
            src="/drink-left.jpg"
            alt=""
            width={300}
            height={420}
            className="rounded-xl shadow-lg"
          />
        </div>

        <div className="col-span-6 relative">
          <Image
            src="/center.jpg"
            alt=""
            width={700}
            height={500}
            className="rounded-2xl shadow-2xl"
          />
          <h1 className="absolute inset-0 flex items-center justify-center text-center font-serif text-6xl leading-tight">
            Geniet Van Een <br />
            Gezellige Tijd Bij <br />
            Cafe Regina
          </h1>
        </div>

        <div className="col-span-3 space-y-4">
          <Image
            src="/drink-right.jpg"
            alt=""
            width={300}
            height={420}
            className="rounded-xl shadow-lg"
          />
          <p className="text-sm text-gray-300 leading-relaxed">
            Café Regina is not only the oldest, but also the nicest café in Zwolle
            and the surrounding area.
          </p>
        </div>
      </div>
    </div>
    </div>
  )
}

export default page
