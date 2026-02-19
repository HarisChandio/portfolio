// app/blog/[slug]/page.tsx
"use client";
import { blogData } from "@/src/lib/blogData";
import { ArrowLeft, ChevronDown } from "lucide-react";
import Head from "next/head";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function BlogPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const data = blogData[slug];

  if (!data) {
    return (
      <>
        <div className="min-h-screen flex items-center justify-center">
          <h1 className="text-2xl font-bold">Blog post not found</h1>
        </div>
      </>
    );
  }

  const { title, description, heroImage, content, faqs } = data;
  const [openFaq, setOpenFaq] = useState<string | null>("faq-0");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity:
      faqs?.map((faq: any) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })) || [],
  };

  return (
    <>
      {/* Note: next/head does not work in App Router as expected, but keeping for compatibility if utilized elsewhere */}
      <Head>
        <title>{title} | Clentro</title>
        <meta name="description" content={description} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>

      <main className="max-w-4xl mx-auto px-4 py-20 space-y-4">
        <button onClick={() => window.history.back()} className=" bg-black cursor-pointer text-white px-6 py-2 text-xs font-bold tracking-[0.05em] rounded transition-transform flex items-center gap-2 duration-200 hover:-translate-y-0.5 hover:bg-[#333] mb-10"><ArrowLeft className="w-4 h-4" /> Go Back</button>

        {heroImage && (
          <img
            src={heroImage.src}
            alt={title}
            className="w-[70%] h-auto mx-auto object-cover"
          />
        )}

        <h1 className="text-4xl font-bold">{title}</h1>

        {content.map((block: any, index: number) => {
          if (block.type === "p") {
            return (
              <p
                key={index}
                dangerouslySetInnerHTML={{ __html: block.content }}
              />
            );
          }
          if (block.type === "h2") {
            return (
              <h2 key={index} className="text-2xl font-bold mt-6">
                {block.content}
              </h2>
            );
          }
          if (block.type === "h5") {
            return (
              <h5 key={index} className="text-md font-bold mt-4">
                {block.content}
              </h5>
            );
          }
          if (block.type === "list") {
            return (
              <ul key={index} className="list-disc list-inside space-y-1">
                {block.items.map((item: string, i: number) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </ul>
            );
          }
          if (block.type === "ordered-list") {
            return (
              <ol key={index} className="list-decimal list-inside space-y-1">
                {block.items.map((item: string, i: number) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </ol>
            );
          }
          if (block.type === "img") {
            return (
              <img
                key={index}
                src={block.src}
                alt={block.alt}
                className="my-4 w-full h-auto"
              />
            );
          }
          return null;
        })}

        {faqs && faqs.length > 0 && (
          <>
            <h2 className="text-2xl font-bold mt-10">FAQs</h2>
            <div className="mt-4 border-t border-gray-200">
              {faqs.map((faq: any, index: number) => {
                const value = `faq-${index}`;
                const isOpen = openFaq === value;
                const contentId = `${value}-content`;
                return (
                  <div key={value} className="border-b border-gray-200">
                    <button
                      type="button"
                      className="w-full py-6 flex items-center justify-between gap-6 text-left font-bold text-lg text-black"
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      onClick={() =>
                        setOpenFaq((prev) => (prev === value ? null : value))
                      }
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={[
                          "h-5 w-5 shrink-0 text-gray-500 transition-transform-all duration-900",
                          isOpen ? "rotate-180" : "rotate-0",
                        ].join(" ")}
                      />
                    </button>

                    <div
                      className="grid transition-[grid-template-rows] duration-900 ease-in-out"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div
                        className="overflow-hidden min-h-0"
                        aria-hidden={!isOpen}
                      >
                        <div
                          id={contentId}
                          className="pb-6 text-gray-700 text-sm leading-relaxed"
                        >
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>
    </>
  );
}
