import { HOME_CARDS } from "@/lib/constants"
import Image from 'next/image'

const About = () => {
  return (
    <main className="sm:mt-24 mt-12 mx-2 lg:mx-0">
        <section className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold text-center">Everything You Need to Trade Smarter</h1>
            <p className="text-center text-gray-500">Our comprehensive trading journal gives you all the tools to improve your trading results</p>
        </section>

        {/* CARDS */}

        <section className="mt-8">
  <ul className="flex flex-col sm:flex-row gap-2 lg:gap-4">
    {HOME_CARDS.map(({image, title, text}) => (
     <li key={title} className="card-hover flex flex-col gap-3 bg-gray-700 border border-gray-600 text-white p-4 lg:p-6 rounded-xl cursor-poiter shadow-lg shadow-black/50 flex-1">
  <div className="bg-yellow-600 p-2 rounded-lg w-fit">
    <Image src={image} alt={title} width={28} height={28} />
  </div>
  <h2 className="font-bold text-lg text-white min-h-[56px]">{title}</h2>
  <p className="text-gray-400 text-sm leading-relaxed pb-4">{text}</p>
</li>
    ))}
  </ul>
</section>
    </main>
  )
}

export default About