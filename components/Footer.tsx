
'use client'

import Link from 'next/link'
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-semibold tracking-wide">Outfyt</h2>
            <p className="mt-4 text-sm text-gray-500 leading-relaxed">
              Premium fashion crafted for confidence.
              Discover styles that define you.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Shop
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-500">
              <li><Link href="/products" className="hover:text-black">All Products</Link></li>
              <li><Link href="/categories/men" className="hover:text-black">Men</Link></li>
              <li><Link href="/categories/women" className="hover:text-black">Women</Link></li>
              <li><Link href="/new-arrivals" className="hover:text-black">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-500">
              <li><Link href="/about" className="hover:text-black">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-black">Contact</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-black">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-black">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Connect
            </h3>
            <div className="mt-4 flex items-center gap-4 text-gray-500">
              <Link href="#" className="hover:text-black"><Instagram size={20} /></Link>
              <Link href="#" className="hover:text-black"><Twitter size={20} /></Link>
              <Link href="#" className="hover:text-black"><Facebook size={20} /></Link>
              <Link href="mailto:support@outfyt.com" className="hover:text-black">
                <Mail size={20} />
              </Link>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Outfyt. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
