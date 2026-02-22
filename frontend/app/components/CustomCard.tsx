'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@digital-tourism/ui-components';

type CardProps = {
  image: string;
  rating?: number;
  title: string;
  shortDesc: string;
  onClick?: () => void;
};

export default function CustomCard(props: CardProps) {
  return (
    <Card
      className="w-auto shadow border-0 hover:cursor-pointer hover:shadow-2xl"
      onClick={props.onClick}
    >
      <CardHeader className="p-2">
        <div className="w-full h-60 rounded-lg relative">
          <div
            className={`bg-cover bg-center w-full h-full rounded-lg`}
            style={{
              backgroundImage: `url(${props.image})`,
            }}
          />
          {props.rating && (
            <div className="absolute top-3 right-4 bg-white w-fit h-fit rounded-md">
              <span className="font-bold mx-2">{props.rating}</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <CardTitle className="text-primary text-xl">{props.title}</CardTitle>
        <CardDescription className="line-clamp-3 text-justify mt-3">
          {props.shortDesc}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
