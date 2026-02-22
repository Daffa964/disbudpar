'use client';

import Image from 'next/image';
import { Button } from '@digital-tourism/ui-components';
import { usePathname } from 'next/navigation';
import { House, Navigation, LayoutDashboard, Compass, Calendar } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const menus = [
    // {
    //   "title": "Beranda",
    //   "link": "/",
    //   "icon": <House size={25} />
    // },
    {
      "title": "Destinasi",
      "link": "/destinations",
      "icon": <Navigation size={25} />
    },
    {
      "title": "Jelajah",
      "link": "/explores",
      "icon": <Compass size={25} />
    },
    {
      "title": "Event",
      "link": "/events",
      "icon": <Calendar size={25} />
    },
    {
      "title": "Lainnya",
      "link": "/other",
      "icon": <LayoutDashboard size={25} />
    },
  ]
  return (
    <>
      <nav className="bg-white border-b border-gray-200 h-fit fixed w-full z-20 top-0 start-0">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <a
            href="/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <Button className="text-white bg-primary hover:bg-gray-800 rounded-tr-sm rounded-bl-sm rounded-tl-xl rounded-br-xl text-sm px-4 py-2 text-center">
              <Image
                src="/images/logo-kudus.png"
                className="w-5 h-6 mr-2"
                width={100}
                height={100}
                alt="Flowbite Logo"
              />
              travelKudus.
            </Button>
          </a>
          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <Button className="text-white bg-primary hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-4 py-2 text-center">
              <Image
                src="/images/idn-flag.svg"
                className="w-5 h-6 mr-2"
                width={100}
                height={100}
                alt="Flowbite Logo"
              />
              IDN
            </Button>
          </div>
          <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1">
            <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white">
              {menus.map((value, index) => {
                return (
                  <li key={index}>
                    <a
                      href={value.link}
                      className={`block py-2 px-3 text-white bg-primary rounded md:bg-transparent md:text-primary md:p-0 ${pathname == value.link ? 'font-semibold' : ''
                        }`}
                      aria-current="page"
                    >
                      {value.title}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </nav>
      <div className="md:hidden bg-white border-t border-gray-300 shadow-lg w-full h-fit -bottom-0 fixed z-50">
        <ul className="flex flex-row p-4 md:p-0 font-medium space-x-6 sm:space-x-10 rtl:space-x-reverse md:border-0 justify-center items-center">
          {menus.map((value, index) => {
            return (
              <li key={index}>
                <a
                  href={value.link}
                  className={`flex flex-col items-center py-2 px-3 md:p-0 text-sm ${pathname == value.link ? 'text-primary font-semibold' : 'text-primary opacity-50'}`}
                >
                  {value.icon}
                  {value.title}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  );
}
