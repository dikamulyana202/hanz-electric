import { Stat } from "@/types";

interface StatItemProps {
    stat: Stat;
}

export default function StatItem({ stat }: StatItemProps) {
    return (
        <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-navy mb-2">
                {stat.value}
                {stat.suffix && (
                    <span>{stat.suffix}</span>
                )}
            </div>
            <p className="text-gray-500 font-medium text-sm sm:text-base">{stat.label}</p>
        </div>
    );
}
