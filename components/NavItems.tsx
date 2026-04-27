'use client'

import { NAV_ITEMS } from '@/lib/constants'
import { taintObjectReference } from 'next/dist/server/app-render/entry-base'
import Link from 'next/link'
import { usePathname } from 'next/navigation'



const NavItems = () => {

    const pathname = usePathname()

    const isActive = (path: string) => {
        if(path === '/') return pathname === '/'
        
        return pathname.startsWith(path)
    }

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault()
        const target = document.querySelector(href)
        if(target) {
            target.scrollIntoView({behavior: 'smooth'})
        }
    }
  return (
   
        <ul className='flex flex-col sm:flex-row p-2 sm:gap-10 font-medium gap-2'>
        {NAV_ITEMS.map(({href, label}) => (
            <li key={href} onClick={(e) => handleScroll(e, href)}>
                <Link href={href} className={`hover:text-yellow-500 transition-colors ${
                    isActive(href) ? 'text-yellow-500' : 'text-gray-100' 
                }`}>
                    {label}
                </Link>
            </li>
        ))}
    </ul>

    
    
  )
}

export default NavItems