"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { FAQ } from "@/types";
import { cn } from "@/lib/utils";

interface FAQItemProps {
    faq: FAQ;
    isActive: boolean;
    onToggle: () => void;
}

export default function FAQItem({ faq, isActive, onToggle }: FAQItemProps) {
    return (
        <div
            className={cn(
                "rounded-lg transition-all duration-300",
                isActive
                    ? "bg-blue-primary p-4 sm:p-6 shadow-lg"
                    : "border border-gray-100 p-4 bg-gray-50 cursor-pointer hover:bg-gray-100"
            )}
            onClick={onToggle}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onToggle();
                }
            }}
        >
            <div className="flex justify-between items-center gap-4">
                <span
                    className={cn(
                        "font-bold text-xs sm:text-sm uppercase",
                        isActive ? "text-white" : "text-navy"
                    )}
                >
                    {faq.question}
                </span>
                {isActive ? (
                    <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-blue-primary shrink-0">
                        <ChevronUp className="w-3 h-3" />
                    </div>
                ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                )}
            </div>
            {isActive && (
                <p className="text-blue-100 text-sm mt-3">{faq.answer}</p>
            )}
        </div>
    );
}
