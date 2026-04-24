import Image from 'next/image'
import Link from 'next/link'
import NavItems from './NavItems'
import UserDropDwon from './UserDropDwon'


const Header = () => {
  return (
    <header className='sticky top-0 bg-gray-800 p-4 text-white w-full'>
        <div className='flex justify-between items-center'>
            <Link href="/">
                <Image src="/asset/images/logo.svg" alt='logo' width={80} height={55}/>
            </Link>

            <nav className='hidden sm:block'>
                {/* NAVITEMS */}
                <NavItems />
            </nav>
           
           {/* USER DROPDOWN    */}

           <UserDropDwon />
        </div>   
    </header>
  )
}

export default Header