import Link from 'next/link';

const services = [
    {
        id: 1,
        title: "Web Development",
        description: "Building fast, responsive, and scalable websites using modern technologies like Next.js, React, and Node.js.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
        )
    },
    {
        id: 2,
        title: "UI/UX Design",
        description: "Creating intuitive and visually stunning user interfaces that provide exceptional user experiences.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
            </svg>
        )
    },
    {
        id: 3,
        title: "Mobile App Development",
        description: "Designing and developing cross-platform mobile applications for iOS and Android devices.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
            </svg>
        )
    },
    {
        id: 4,
        title: "SEO Optimization",
        description: "Improving your website's visibility on search engines to attract more organic traffic.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
        )
    }
];

export default function Services() {
    return (
        <section className="py-[120px] bg-white" id="services">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="text-center mb-[80px]">
                    <span className="text-primary font-bold tracking-wider uppercase mb-2 block text-sm">What I Do</span>
                    <h2 className="font-display text-[3rem] font-extrabold text-dark leading-tight">My Services</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]">
                    {services.map((service) => (
                        <div key={service.id} className="group p-[30px] rounded-[30px] border border-[#eee] hover:border-transparent hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-white transition-all duration-300 relative overflow-hidden">
                            {/* Hover Background Accent */}
                            <div className="absolute inset-0 bg-light opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                            <div className="w-[70px] h-[70px] rounded-2xl bg-light group-hover:bg-white flex items-center justify-center text-primary mb-[30px] transition-colors duration-300 shadow-sm">
                                {service.icon}
                            </div>

                            <h3 className="font-display text-[1.5rem] font-bold text-dark mb-[15px] group-hover:text-primary transition-colors">{service.title}</h3>
                            <p className="text-text-dim leading-[1.7] text-[1rem]">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
