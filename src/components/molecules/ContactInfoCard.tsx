import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContactInfoCardProps {
    icon: LucideIcon;
    title: string;
    value: string;
    iconClassName?: string;
    iconWrapperClassName?: string;
}

export default function ContactInfoCard({
    icon: Icon,
    title,
    value,
    iconClassName,
    iconWrapperClassName,
}: ContactInfoCardProps) {
    return (
        <div className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-4 shadow-sm">
            <div
                className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    iconWrapperClassName || "bg-gray-50 text-gray-500"
                )}
            >
                <Icon className={cn("w-4 h-4", iconClassName)} />
            </div>
            <div>
                <h4 className="font-bold text-navy text-sm uppercase">{title}</h4>
                <p className="text-xs text-gray-500">{value}</p>
            </div>
        </div>
    );
}
