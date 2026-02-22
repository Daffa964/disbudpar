"use client";
import { ReactNode } from "react";

type ContentSectionProps = { titleSection: string, subTitleSection: string, children: ReactNode}

export default function ContentSection(props: ContentSectionProps) {

    return (
        <div className="text-primary my-16 lg:my-28">
            <h1 className="text-2xl lg:text-4xl font-extrabold font-sans">{props.titleSection}</h1>
            <p className="text-sm lg:text-lg mb-5 lg:mb-10">{props.subTitleSection}</p>
            {props.children}
        </div>
    );
}
