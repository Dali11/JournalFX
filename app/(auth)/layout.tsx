import Testimonial from "@/components/forms/Testimonial"
import Image from "next/image"
import Link from "next/link"


const layout = ({children}: {children: React.ReactNode}) => {
  return (
    <main className=" p-4 lg:p-8 flex flex-col lg:flex-row gap-6 justify-between items-start">
        <section className="scrollbar-hide-default">
            <Link href="/" className="text-2xl font-bold">
                <Image src="asset/images/logo.svg" alt="Logo" width={140} height={32} className="w-auto h-8"/>
            </Link>

            <div className="pb-6 lg:pb-8 flex-1">{children}</div>
        </section>

            {/* AUTH RIGHT SECTION */}

        <section className="hidden lg:block">
           <Testimonial />
        </section>
        
    </main>
    )
}

export default layout