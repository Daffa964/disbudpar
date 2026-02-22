import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@digital-tourism/ui-components';
import { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { WeatherBar } from './WeatherBar';
import { YouTubeEmbed } from 'react-social-media-embed';

const dataCarousels = [
  {
    lokasi: 'Masjid Al-Aqsha',
    lokasi2: 'Menara Kudus',
    title: 'the icon of Kudus',
    title2: 'Menara Kudus',
    image: '/images/explores/explore-3.png',
  },
  {
    lokasi: 'Masjid Makam',
    lokasi2: 'Sunan Muria',
    title: 'the other icon of Kudus',
    title2: 'Sunan Muria',
    image: '/images/carousels/carousel-makam-muria.jpeg',
  },
  {
    lokasi: 'Museum',
    lokasi2: 'Kretek',
    title: 'the other icon of Kudus',
    title2: 'Museum Kretek',
    image: '/images/explores/explore-2.png',
  },
];

type CarouselHeaderProps = { withWeather?: boolean, className?: string; };

export function CarouselHeader(props: CarouselHeaderProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());
    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <Carousel className={props.className} setApi={setApi} autoplay={5000} opts={{ loop: true }}>
      <CarouselContent className="gap-2">
        {dataCarousels.map((value, index) => {
          return (
            <CarouselItem
              key={index}
              className="bg-cover bg-center min-h-96 lg:h-[800px] rounded-3xl"
              style={{
                backgroundImage: `url(${value.image})`,
              }}
            >
              <div className="w-full h-full flex flex-col justify-between p-8 lg:p-20">
                <div className="self-end text-lg text-center text-white -space-y-4 lg:space-y-2 mt-8">
                  <div className="font-[300] lg:text-[50px]">{value.title}</div>
                  <div className="font-semibold text-4xl lg:text-[100px] font-qwitcherQrypen tracking-widest">
                    {value.title2}
                  </div>
                </div>
                <div className="self-start flex items-center gap-2 font-bold text-white">
                  <MapPin className="hidden lg:block" size={36} />
                  <MapPin className="block lg:hidden" size={24} />
                  <div className="text-sm lg:text-lg text-nowrap">
                    <span className="font-[300]">{value.lokasi}</span>
                    <br />
                    <span className="font-[700]">{value.lokasi2}</span>
                  </div>
                </div>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <div className={`absolute bottom-4 ${!props.withWeather ? 'lg:bottom-10 lg:w-96' : ''} lg:-bottom-14 left-1/2 transform -translate-x-1/2`}>
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className={`w-12 lg:w-full h-1 bg-white cursor-pointer ${
                current === index ? '' : 'opacity-30'
              }`}
              onClick={() => {
                api?.scrollTo(index);
              }}
            />
          ))}
        </div>
        {props.withWeather && <WeatherBar className="hidden lg:flex" />}
      </div>
    </Carousel>
  );
}

export function CarouselVideos() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());
    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);
  return (
    <Carousel setApi={setApi} opts={{ loop: true }}>
      <CarouselContent className="items-center gap-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <CarouselItem key={index} className="pl-1 md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <YouTubeEmbed
                url={
                  'https://www.youtube.com/watch?v=Pt86nJbf_vo&pp=ygUeYWlyIHRlcmp1biBtb250ZWwgbXVyaWEga3VkdXMg'
                }
                width={current === index ? 500 : 500}
                height={current === index ? 250 : 200}
                style={{
                  borderRadius: '16px',
                  opacity: current === index ? '1' : '0.3',
                }}
                youTubeProps={{
                  onPlay: async (r) => console.log('gg'),
                }}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="absolute -bottom-14 left-1/2 transform -translate-x-1/2">
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className={`h-1 bg-white cursor-pointer ${
                current === index ? '' : 'opacity-30'
              }`}
              onClick={() => {
                api?.scrollTo(index);
              }}
            />
          ))}
        </div>
      </div>
    </Carousel>
  );
}
