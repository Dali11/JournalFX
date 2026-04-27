import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Home = () => {
  return (
    <main className='mt-8 lg:mt-16 flex flex-col sm:flex-row sm:gap-14'>
        {/* HERO SECTION */}
        <section className='flex flex-col gap-8 box-border'>
            <h1 className='text-5xl font-medium lg:font-bold'>Track Your Trades. <span className='text-yellow-500'>Master Your Discipline</span></h1>
            <p className='text-gray-500 text-center'>A powerful trading journal to analyze performance, eliminate mistakes, and build consistency</p>

            <div className="flex flex-col sm:flex-row gap-2 sm:mt-10 mx-4">
                
                <Link href="/sign-in" className='flex justify-center bg-white font-bold text-black p-2 px-10 sm:px-10 rounded-md cursor-pointer hover:bg-yellow-400'>
                    Get Started
                    <ArrowRight />
                </Link>
                <Link href="/about" className='border-2 border-slate-400 hover:border-yellow-400 hover:text-black p-2 py-[6px] px-10 sm:px-10 rounded-md cursor-pointer hover:bg-yellow-400'>Learn More</Link>
            </div>
            
        </section>

        <div className="mt-8 sm:mt-0">           
                <Image src="/asset/images/home-holder.png" alt='home-image' width={900} height={150}/>
            </div>
    </main>
  )
}

export default Home