import Image from "next/image";
import { Calendar, User } from "lucide-react";
import { BlogPost } from "@/types";
import { cn } from "@/lib/utils";

interface BlogCardProps {
    post: BlogPost;
    isReversed?: boolean;
}

export default function BlogCard({ post, isReversed = false }: BlogCardProps) {
    return (
        <div
            className={cn(
                "flex flex-col lg:flex-row items-center gap-8 lg:gap-16",
                isReversed && "lg:flex-row-reverse text-left lg:text-left"
            )}
        >
            {/* Image Section */}
            <div className="w-full lg:w-1/2">
                <div className="relative aspect-16/10 sm:aspect-video  group cursor-pointer">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover rounded-md group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
            </div>

            {/* Content Section */}
            <div className="w-full lg:w-1/2 flex flex-col items-start">
                <div className="flex items-center gap-6 text-gray-400 text-[11px] mb-6 uppercase font-bold tracking-widest">
                    <span className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-gray-300" /> {post.date}
                    </span>
                    <span className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-gray-300" /> {post.author}
                    </span>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-navy leading-tight mb-4 uppercase hover:text-blue-primary transition cursor-pointer">
                    {post.title}
                </h3>

                <p className="text-gray-500 text-xs sm:text-sm mb-8 leading-relaxed max-w-lg">
                    {post.excerpt}
                </p>

                <a
                    href={`/artikel/${post.slug}`}
                    className={cn(
                        "inline-flex items-center justify-center font-bold py-3 px-10 rounded-md transition duration-300 shadow-xl",
                        isReversed
                            ? "bg-navy text-white hover:bg-black"
                            : "bg-yellow-accent text-navy hover:bg-yellow-400 shadow-yellow-accent/20"
                    )}
                >
                    Learn More
                </a>
            </div>
        </div>
    );
}
