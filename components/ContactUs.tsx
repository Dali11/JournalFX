import { ArrowRight } from "lucide-react"
import Link from "next/link"


const ContactUs = () => {
  return (
    <div className=" flex flex-col justify-center items-center gap-10 text-white mx-2 lg:mx-0 mt-8 sm:mt-24 text-center">
       <div className="content">
         <h1 className="font-bold text-4xl">Start Journaling Your Trade Today</h1>
            <p className="text-center mt-3 text-gray-500 sm:w-150">Join thousands of trades who are already improving their results with JournalFX. Create your free account and take controlof your tradiing journey.</p>
       </div>

        <div className="mb-10">
            <Link href="/sign-in" className='group flex justify-center bg-yellow-500 font-bold text-black p-2 px-10 sm:px-10 rounded-md cursor-pointer'>
                    Create Free Account
                    <ArrowRight className="ml-1 transition-transform duration-300 group-hover:translate-x-1"/>
                </Link>

                <p className="text-gray-500 text-sm mt-2">
                    No credit card required. Free forever for basic features.
                </p>
        </div>
    </div>
  )
}

export default ContactUs