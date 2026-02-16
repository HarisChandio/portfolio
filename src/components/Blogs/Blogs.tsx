
import Image from 'next/image';
import Link from 'next/link';

const blogs = [
    {
        id: 1,
        title: "Mastering Web Performance",
        excerpt: "Learn how to optimize your website for lightning-fast load times and better user experience.",
        category: "Performance",
        date: "Oct 12, 2024",
        image: "https://images.unsplash.com/photo-1460925895917-af463608ea44?q=80&w=1000&auto=format&fit=crop",
        link: "#"
    },
    {
        id: 2,
        title: "The Power of Tailwind CSS",
        excerpt: "Why utility-first CSS is changing the way we build modern web interfaces.",
        category: "Development",
        date: "Sep 28, 2024",
        image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop",
        link: "#"
    },
    {
        id: 3,
        title: "Designing for Accessibility",
        excerpt: "Inclusive design practices to ensure your digital products are usable by everyone.",
        category: "Design",
        date: "Aug 15, 2024",
        image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=1000&auto=format&fit=crop",
        link: "#"
    }
];

export default function Blogs() {
    return (
        <section className="py-[100px] bg-light" id="blogs">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="text-center mb-[60px]">
                    <span className="text-primary font-bold tracking-wider uppercase mb-2 block">Our Blog</span>
                    <h2 className="font-display text-[3rem] font-extrabold text-dark">Latest News</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px]">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="bg-white rounded-[20px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-300 group flex flex-col h-full">
                            <div className="relative h-[240px] w-full overflow-hidden">
                                <Image
                                    src={blog.image}
                                    alt={blog.title}
                                    fill
                                    className="object-cover transition-transform duration-500 ease group-hover:scale-105"
                                />
                                <div className="absolute top-[20px] right-[20px] bg-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-primary shadow-sm">
                                    {blog.category}
                                </div>
                            </div>

                            <div className="p-[30px] flex flex-col flex-1">
                                <span className="text-sm text-[#999] mb-[10px] block font-medium">{blog.date}</span>
                                <h3 className="font-display text-[1.5rem] font-bold text-dark mb-[15px] leading-[1.3] group-hover:text-primary transition-colors line-clamp-1">
                                    <Link href={blog.link}>{blog.title}</Link>
                                </h3>
                                <p className="text-text-dim text-[1rem] leading-[1.6] mb-[25px] flex-1 line-clamp-2">
                                    {blog.excerpt}
                                </p>

                                <Link href={blog.link} className="inline-flex items-center gap-[8px] font-bold text-primary text-[0.95rem] hover:underline mt-auto">
                                    Read Article
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
