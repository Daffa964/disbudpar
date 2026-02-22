"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@digital-tourism/ui-components"
import { FAQs } from "shared-types/src/lib/faqs-type";
import { CheckboxIcon } from "@radix-ui/react-icons"

type FAQProps = { data: FAQs[] }

export default function SectionFAQ(props: FAQProps) {
    return (
        <div className="md:flex items-start justify-between my-20 text-primary">
            <div>
                <h1 className="text-[45px] font-semibold mb-10 mr-20 xl:mr-80 md:mb-0 hidden md:block">Frequently<br /> Asked<br /> Questions (FAQs)</h1>
                <div className="md:hidden mb-5">
                    <h1 className="text-2xl font-extrabold">Frequently Asked Questions (FAQs)</h1>
                    <span className="text-[16px]">Yuk Kenali Kudus lebih dalam!</span>
                </div>
            </div>
            <Accordion type="single" collapsible className="border-[1px] border-[#3A4C59] rounded-xl w-full">
                {props.data.map((value, index) => {
                    return (
                        <AccordionItem key={index} value={`item-${index + 1}`} className="px-4 border-b-[1px] border-[#3A4C59] last:border-0">
                            <AccordionTrigger className="text-left">
                                <div>
                                    <div className="flex items-center gap-x-3">
                                        <CheckboxIcon className="w-5 h-5" />
                                        <h3 className="font-semibold text-lg">{value.title}</h3>
                                    </div>
                                    <span className="font-medium ml-8">{value.category}</span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                {value.content}
                            </AccordionContent>
                        </AccordionItem>
                    )
                })}
            </Accordion>
        </div>
    );
}