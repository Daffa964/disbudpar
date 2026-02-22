"use client";

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    Input,
    Button,
    Textarea,
} from "@digital-tourism/ui-components"
import Image from "next/image";
import { MapPin } from 'lucide-react';

const formSchema = z.object({
    username: z.string().min(2).max(50),
})

// type QuestionProps = { data: [] }

export default function SectionQuestion() {
    // 1. Define your form.
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: "",
        },
    })

    // 2. Define a submit handler.
    function onSubmit(values: z.infer<typeof formSchema>) {
        // Do something with the form values.
        // ✅ This will be type-safe and validated.
        console.log(values)
    }

    return (
        <div className="flex items-center shadow-lg hover:cursor-pointer hover:shadow-2xl rounded-[20px] w-full h-fit mb-20 text-primary">
            <div className="w-full h-96 hidden md:block relative">
                <Image src="/images/img-3.jpg" className="w-full h-full rounded-l-[20px]" style={{objectFit: 'cover'}} width={500} height={500} alt="Image" />
                <div className="absolute bottom-6 left-6 text-white flex items-center">
                    {/* <PlusIcon className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" /> */}
                    <MapPin size={36} />
                    <div>
                        <p className="mx-2">Air Terjun Montel</p>
                        <p className="font-bold mx-2">Japan, Kudus</p>
                    </div>
                </div>
            </div>
            <div className="w-full py-5 px-[50px]">
                <h3 className="text-4xl font-semibold">Punya Pertanyaan?</h3>
                <div>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 mt-10">
                            <FormField
                                control={form.control}
                                name="username"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl>
                                            <Input placeholder="Email.." className="rounded shadow-lg border-0 mb-6" {...field} />
                                        </FormControl>
                                        <FormControl>
                                            <Textarea placeholder="Tulis Pertanyaanmu.." className="rounded shadow-lg border-0" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="float-right">
                                <Button type="submit" className="rounded-[10px] py-6">
                                    Kirim
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-5" viewBox="0 -960 960 960" fill="#e8eaed"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z" /></svg>
                                </Button>
                            </div>
                        </form>
                    </Form>
                </div>
            </div>
        </div>
    );
}