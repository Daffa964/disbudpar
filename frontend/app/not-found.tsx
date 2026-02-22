'use client';

import { Button } from '@digital-tourism/ui-components';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Custom404() {
    const router = useRouter();

    return (
        <>
            <div className="absolute top-1/2 sm:left-1/2 transform sm:-translate-x-1/2 -translate-y-1/2 mx-5 sm:mx-0">
                <div className='flex flex-col items-center justify-center'>
                    <Image
                        src="/images/404.png"
                        // className="w-5 h-6 mr-2"
                        width={600}
                        height={600}
                        alt="404 Image"
                    />
                    <div className="text-center mt-5 mb-10 text-[18px] md:text-[25px]">
                        <h4>Looks like this page doesn’t exist!</h4>
                        <p>Go back to home and continue exploring.</p>
                    </div>
                    <Button className="text-[20px] px-14 py-5 flex items-center" onClick={() => router.push('/')}>
                        Beranda
                    </Button>
                </div>
            </div>
            <div className="text-center absolute sm:left-1/2 sm:transform sm:-translate-x-1/2 bottom-6 mx-4 sm:mx-0">
                <p className="text-md">Copyrights © 2024 | Dinas Kebudayaan dan Pariwisata Kabupaten Kudus</p>
                <span className="text-md font-semibold">Developed by MCC UMK</span>
            </div>

        </>
    )
}