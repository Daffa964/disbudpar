"use client";
import { InstagramLogoIcon } from '@radix-ui/react-icons';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-primary text-white w-full mt-20 relative bottom-24 md:bottom-0">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="lg:flex lg:justify-between">
          <div className="flex flex-col items-center lg:block">
            <a href="/" className="text-4xl font-semibold">
              travelKudus.
            </a>
            <p className="w-[18rem] lg:w-96 text-center lg:text-start mt-5 text-[10px] lg:text-[15px]">Komplek GOR, Jalan Wergu Wetan, Wergu Wetan, Kec. Kota Kudus, Kabupaten Kudus, Jawa Tengah 59318</p>
            <hr className="w-[35%] lg:w-1/2 my-6" />
            <span className="font-semibold text-sm">(0291) 435958</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-0 sm:gap-x-20">
            <div className="flex flex-col items-center lg:block my-10 lg:my-0">
              <ul className="font-semibold">
                <li className="mb-3">
                  <span className="uppercase text-lg hidden lg:block">Destinasi</span>
                </li>
                <li className="mb-3">
                  <span className="uppercase text-lg hidden lg:block">Atraksi</span>
                </li>
                <li className="mb-3">
                  <span className="uppercase text-lg hidden lg:block">Event</span>
                </li>
                <li className="mb-3 text-center lg:text-start">
                  <a href="#" className="hover:underline font-normal text-sm">Term & Conditions</a>
                </li>
                <li className="mb-3 text-center lg:text-start">
                  <a href="#" className="hover:underline font-normal text-sm">Privacy Policy</a>
                </li>
              </ul>
            </div>
            <div className="text-center lg:text-start mb-10 lg:mb-0">
              <h2 className="mb-4 text-xl font-semibold text-white uppercase">Follow Kami di</h2>
              <ul className="text-white font-medium flex items-center gap-x-4 justify-center lg:justify-start">
                <li>
                  <a href='#' className="bg-white hover:bg-gray-300 hover:cursor-pointer rounded-full p-1.5 inline-flex">
                    <Image
                      src="/images/icons/youtube.svg"
                      className="w-6 h-6"
                      width={500}
                      height={500}
                      alt="Youtube Icon"
                    />
                  </a>
                </li>
                <li>
                  <a href='https://www.instagram.com/disbudparkudus/' className="bg-white hover:bg-gray-300 hover:cursor-pointer rounded-full p-1.5 inline-flex">
                    <InstagramLogoIcon className="h-6 w-6 text-primary" />
                  </a>
                </li>
                <li>
                  <a href='#' className="bg-white hover:bg-gray-300 hover:cursor-pointer rounded-full p-1.5 inline-flex">
                    <Image
                      src="/images/icons/email.svg"
                      className="w-6 h-6 text-primary"
                      width={500}
                      height={500}
                      alt="Email Icon"
                    />
                  </a>
                </li>
                <li>
                  <a href='#' className="bg-white hover:bg-gray-300 hover:cursor-pointer rounded-full p-1.5 inline-flex">
                    <Image
                      src="/images/icons/tiktok.svg"
                      className="w-6 h-6"
                      width={500}
                      height={500}
                      alt="Tiktok Icon"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-center lg:mt-20">
          <p className="text-md text-white">Copyrights © 2024 | Dinas Kebudayaan dan Pariwisata Kabupaten Kudus</p>
          <span className="text-md text-white font-semibold">Developed by MCC UMK</span>
        </div>
      </div>
    </footer>
  );
}
