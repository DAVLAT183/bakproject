import Image from 'next/image'
import React from 'react'
import Icon from '../../../public/Group8722.png'
import Link from 'next/link'

const Header = () => {
  return (
    <div>
      <div className="flex justify-around items-center h-[60px]">

        <Image src={Icon} alt="Logo" className="h-10" />

        <nav className="flex gap-[10px] uppercase">
          <Link href="/" className="text-white transition">
            Home
          </Link>
          <Link href="/drinks" className="text-white transition">
            Drinks
          </Link>
          <Link href="/small-hunger" className="text-white transition">
            Small Hunger
          </Link>
          <Link href="/suggestions" className="text-white transition">
            Suggestions
          </Link>
          <Link href="/photos" className="text-white transition">
            Photos
          </Link>
          <Link href="/about" className="text-white transition">
            About Us
          </Link>
          <Link href="/contact" className="text-white transition">
            Contact Us
          </Link>
        </nav>

      </div>
    </div>

  )
}

export default Header
