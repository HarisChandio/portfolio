'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const testimonials = [
    {
        id: 1,
        name: "Sarah Johnson",
        role: "CEO at StartUp Inc.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
        quote: "Haris transformed our digital presence completely. The attention to detail and creative approach were exactly what we needed to scale our business efficiently.",
        rating: 5
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Product Manager",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        quote: "Working with Haris was a breeze. He understood our vision immediately and delivered a product that exceeded our expectations in every way.",
        rating: 5
    },
    {
        id: 3,
        name: "Ali Ahmed",
        role: "Product Manager",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        quote: "Working with Haris was a breeze. He understood our vision immediately and delivered a product that exceeded our expectations in every way. Working with Haris was a breeze. He understood our vision immediately and delivered",
        rating: 5
    },
    {
        id: 4,
        name: "John Doe",
        role: "Product Manager",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        quote: "Working with Haris was a breeze. He understood our vision immediately and delivered a product that exceeded our expectations in every way. Working with Haris was a breeze.",
        rating: 5
    },
    {
        id: 5,
        name: "Jane Smith",
        role: "Product Manager",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        quote: "Working with Haris was a breeze. He understood our vision immediately and delivered a product that exceeded our expectations in every way. Working with Haris was a breeze. He understood our vision immediately and delivered a product that exceeded our expectations in every way.",
        rating: 5
    }
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [testimonialsPerPage, setTestimonialsPerPage] = useState(2);
    const [isAnimating, setIsAnimating] = useState(false);
    const [direction, setDirection] = useState<'next' | 'prev'>('next');

    // Detect screen size and adjust testimonials per page
    useEffect(() => {
        const handleResize = () => {
            // For mobile devices (screens smaller than 768px), show 1 testimonial
            // For larger screens, show 2 testimonials
            if (window.innerWidth < 768) {
                setTestimonialsPerPage(1);
            } else {
                setTestimonialsPerPage(2);
            }
        };

        // Set initial value
        handleResize();

        // Add event listener
        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Calculate max index based on current testimonialsPerPage
    const maxIndex = Math.max(0, testimonials.length - testimonialsPerPage);

    // Reset currentIndex if it exceeds maxIndex when screen size changes
    useEffect(() => {
        if (currentIndex > maxIndex) {
            setCurrentIndex(maxIndex);
        }
    }, [maxIndex, currentIndex]);

    const handlePrevious = () => {
        if (currentIndex > 0 && !isAnimating) {
            setDirection('prev');
            setIsAnimating(true);
            // Fade out current testimonials
            setTimeout(() => {
                setCurrentIndex(currentIndex - 1);
                // Fade in new testimonials
                setTimeout(() => {
                    setIsAnimating(false);
                }, 500);
            }, 300);
        }
    };

    const handleNext = () => {
        if (currentIndex < maxIndex && !isAnimating) {
            setDirection('next');
            setIsAnimating(true);
            // Fade out current testimonials
            setTimeout(() => {
                setCurrentIndex(currentIndex + 1);
                // Fade in new testimonials
                setTimeout(() => {
                    setIsAnimating(false);
                }, 500);
            }, 300);
        }
    };

    const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + testimonialsPerPage);
    
    // Check if buttons should be disabled
    const isPreviousDisabled = currentIndex === 0;
    const isNextDisabled = currentIndex >= maxIndex;

    return (
        <section className="py-[100px] bg-light overflow-hidden" id="testimonials">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="flex flex-col lg:flex-row items-center gap-[60px]">
                    {/* Left Column: Text & Navigation */}
                    <div className="flex-1 lg:max-w-[40%] text-center lg:text-left">
                        <span className="text-primary font-bold tracking-wider uppercase mb-4 block text-sm">Testimonial</span>
                        <h2 className="font-display text-[2.5rem] md:text-[3.5rem] font-extrabold text-dark leading-[1.1] mb-6">
                            Don't Believe Me? <br /> Check What Clients Think Of Us
                        </h2>
                        <p className="text-text-dim text-[1rem] leading-[1.6] mb-10 max-w-[400px] mx-auto lg:mx-0">
                            We pride ourselves on delivering exceptional results. See what our partners have to say about their experience working with us.
                        </p>

                        <div className="flex gap-4 justify-center lg:justify-start">
                            <button 
                                onClick={handlePrevious}
                                disabled={isPreviousDisabled}
                                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-lg ${
                                    isPreviousDisabled 
                                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50' 
                                        : 'bg-primary text-white cursor-pointer hover:scale-110 hover:shadow-primary/30'
                                }`}
                                aria-label="Previous testimonials"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                            </button>
                            <button 
                                onClick={handleNext}
                                disabled={isNextDisabled}
                                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-lg ${
                                    isNextDisabled 
                                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50' 
                                        : 'bg-primary text-white cursor-pointer hover:scale-110 hover:shadow-primary/30'
                                }`}
                                aria-label="Next testimonials"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Cards */}
                    <div className="flex-1 w-full flex flex-col md:flex-row gap-[30px] pt-[50px] relative overflow-hidden">
                        {visibleTestimonials.map((testimonial, idx) => (
                            <div 
                                key={`${testimonial.id}-${currentIndex}`} 
                                className={`bg-white rounded-[30px] px-[30px] pb-[40px] pt-[60px] relative shadow-[0_20px_60px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] flex-1 mt-[40px] md:mt-0 group transition-all duration-500 ease-in-out ${
                                    isAnimating 
                                        ? direction === 'next' 
                                            ? 'opacity-0 translate-x-8 scale-95' 
                                            : 'opacity-0 -translate-x-8 scale-95'
                                        : 'opacity-100 translate-x-0 scale-100'
                                }`}
                                style={{
                                    transitionDelay: isAnimating ? '0ms' : `${idx * 100}ms`
                                }}
                            >
                                {/* Floating Avatar */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90px] h-[90px] rounded-full border-[5px] border-white shadow-md overflow-hidden bg-white">
                                    <Image
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                {/* Quote Icon */}
                                <div className="text-center mb-6">
                                    <span className="inline-block text-primary text-[2rem] leading-none opacity-80">❝</span>
                                </div>

                                {/* Content */}
                                <div className="text-center">
                                    <h4 className="font-display font-bold text-dark text-[1.2rem] mb-1">{testimonial.name}</h4>
                                    <span className="text-xs text-primary font-bold tracking-wide uppercase mb-5 block">{testimonial.role}</span>

                                    <p className="text-text-dim text-[0.95rem] leading-[1.7] italic">
                                        "{testimonial.quote}"
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
