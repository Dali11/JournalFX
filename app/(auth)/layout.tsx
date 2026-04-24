import Image from "next/image"
import Link from "next/link"


const layout = ({children}: {children: React.ReactNode}) => {
  return (
    <main className="auth-layout">
        <section className="auth-left-section scrollbar-hide-default">
            <Link href="/" className="text-2xl font-bold">
                <Image src="/logo.svg" alt="Logo" width={140} height={32} w-auto h-8/>
            </Link>

            <div className="pb-6 lg:pb-8 flex-1">{children}</div>
        </section>
        
    </main>
    )
}

export default layout