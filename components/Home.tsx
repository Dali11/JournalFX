import { ArrowBigRight, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Home = () => {
  return (
    <main className='mt-8 lg:mt-24'>
        {/* HERO SECTION */}
        <section className='flex flex-col justify-between gap-6 box-border'>
            <h1 className='text-5xl font-md lg:font-bold'>Track Your Trades. <span className='text-yellow-500'>Master Your Discipline</span></h1>
            <p className='text-gray-500'>A Powerful trading journal to analyze performance, eliminate mistakes, and grow consistency</p>

            <div className="sm:mt-7 flex flex-col lg:flex-row sm:flex-row gap-4 justify-center sm:items-center mx-6">
                
                <Link href="/sign-in" className='flex justify-center bg-white font-bold text-black p-2 px-10 sm:px-20 rounded-md cursor-pointer hover:bg-yellow-400'>
                    Get Started
                    <ArrowRight />
                </Link>
                <Link href="/about" className='border-3 border-slate-400 hover:border-yellow-400 hover:text-black p-2 py-[6px] px-10 sm:px-20 rounded-md cursor-pointer hover:bg-yellow-400'>Learn More</Link>
            </div>
        
            <div className="relative w-full h-[300px] lg:h-[600px] sm:mt-8 z-[-1]">
                <Image 
                 src="/asset/icons/home-render.png" 
                    alt='home-image' 
                    fill
                    className="object-contain"
                 />
            </div>
        </section>
    </main>
  )
}

export default Home