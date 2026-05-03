import BlogCard from "@/components/molecules/BlogCard";
import { blogPosts } from "@/data/blog-posts";

export default function BlogSection() {
    return (
        <section className="py-16 sm:py-24 bg-white" id="artikel">
            <div className="container mx-auto px-4 md:px-8">
                {/* Header Section */}
                <div className="text-center mb-16 sm:mb-20">
                    <span className="inline-block border border-navy rounded px-4 py-1 text-[10px] font-bold text-navy uppercase tracking-widest mb-4">
                        THE ELECTRICIAN'S BLOG
                    </span>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-navy max-w-2xl mx-auto leading-tight uppercase">
                        SEMUA YANG PERLU ANDA KETAHUI TENTANG KESELAMATAN LISTRIK
                    </h2>
                </div>

                {/* Blog Posts List */}
                <div className="flex flex-col gap-16 max-w-7xl mx-auto">
                    {blogPosts.map((post, index) => (
                        <BlogCard
                            key={post.id}
                            post={post}
                            isReversed={index % 2 !== 0}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
