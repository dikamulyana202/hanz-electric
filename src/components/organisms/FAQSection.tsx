"use client";

import { useState } from "react";
import Image from "next/image";
import FAQItem from "@/components/molecules/FAQItem";
import { faqs } from "@/data/faqs";

export default function FAQSection() {
    const [activeId, setActiveId] = useState("4");

    return (
        <section className="py-10 sm:py-16 bg-white" id="faq">
            <div className="container mx-auto px-4 md:px-8">
                <div className="mb-6 sm:mb-10">
                    <span className="inline-block border border-gray-300 rounded px-3 py-1 text-xs font-bold text-navy uppercase tracking-wider mb-4">
                        FAQ
                    </span>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-navy">
                        PERTANYAAN YANG SERING DIAJUKAN
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 sm:gap-10">
                    {/* FAQ Image */}
                    <div className="lg:w-5/12 aspect-square">
                        <Image
                            src="/images/without3.jpeg"
                            alt="Pekerjaan Listrik"
                            width={600}
                            height={400}
                            className="w-full h-full object-cover rounded-xl shadow-md min-h-[300px] sm:min-h-[400px]"
                        />
                    </div>

                    {/* Accordion */}
                    <div className="lg:w-7/12 flex flex-col gap-4">
                        {faqs.map((faq) => (
                            <FAQItem
                                key={faq.id}
                                faq={faq}
                                isActive={activeId === faq.id}
                                onToggle={() =>
                                    setActiveId(activeId === faq.id ? "" : faq.id)
                                }
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
