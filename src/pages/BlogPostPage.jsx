import { useEffect, useRef } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import NavBar from "../components/NavBar";
import LocationFooterSection from "../sections/LocationFooterSection";
import useSeo from "../hooks/useSeo";
import { useEnquiry } from "../context/EnquiryContext";
import { getPostBySlug, getSortedPosts } from "../constants/blog";
import { PostMeta } from "./BlogPage";

gsap.registerPlugin(ScrollTrigger);

const Paragraph = ({ parts, className = "font-paragraph text-[#2f3d1f] text-base md:text-[1.125rem] leading-[1.85] mb-6" }) => (
  <p className={className}>
    {parts.map((part, i) =>
      typeof part === "string" ? (
        part
      ) : (
        <Link
          key={i}
          to={part.to}
          className="text-dark-brown font-semibold underline decoration-light-brown decoration-2 underline-offset-4 hover:text-mid-brown transition-colors"
        >
          {part.text}
        </Link>
      )
    )}
  </p>
);

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const { openEnquireModal } = useEnquiry();
  const containerRef = useRef(null);

  useSeo(post ? post.seo : {});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useGSAP(
    () => {
      if (!post) return;
      gsap.from(".post-hero-reveal", {
        y: 36,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
      });
      gsap.utils.toArray(".post-section").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
    },
    { scope: containerRef, dependencies: [slug] }
  );

  if (!post) return <Navigate to="/blog" replace />;

  const others = getSortedPosts().filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div ref={containerRef} className="bg-milk min-h-screen w-full overflow-x-hidden">
      <NavBar />

      <article>
        {/* Hero */}
        {post.coverHasText ? (
          <header className="bg-[#1f3810] w-full px-5 md:px-12 lg:px-20 pt-32 md:pt-40 pb-10 md:pb-14">
            <div className="max-w-5xl mx-auto">
              <Link
                to="/blog"
                className="post-hero-reveal inline-flex items-center gap-2 text-white/80 hover:text-white text-xs md:text-sm uppercase tracking-[0.3em] font-paragraph mb-6"
              >
                ← All articles
              </Link>
              <h1 className="post-hero-reveal text-3xl sm:text-4xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
                {post.title}
              </h1>
              <div className="post-hero-reveal">
                <PostMeta post={post} light />
              </div>
            </div>
          </header>
        ) : (
        <header className="relative w-full min-h-[70vh] md:min-h-[85vh] flex items-end overflow-hidden">
          <img
            src={post.cover}
            alt={post.coverAlt}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14260b] via-[#14260b]/55 to-black/10" />
          <div className="relative z-10 w-full px-5 md:px-12 lg:px-20 pb-12 md:pb-20 pt-32">
            <div className="max-w-5xl mx-auto">
              <Link
                to="/blog"
                className="post-hero-reveal inline-flex items-center gap-2 text-white/80 hover:text-white text-xs md:text-sm uppercase tracking-[0.3em] font-paragraph mb-6"
              >
                ← All articles
              </Link>
              <h1 className="post-hero-reveal text-3xl sm:text-4xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
                {post.title}
              </h1>
              <div className="post-hero-reveal">
                <PostMeta post={post} light />
              </div>
            </div>
          </div>
        </header>
        )}

        {post.coverHasText && (
          <div className="bg-[linear-gradient(#1f3810_50%,transparent_50%)] px-5 md:px-12 lg:px-20">
            <figure className="post-hero-reveal max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl">
              <img src={post.cover} alt={post.coverAlt} className="w-full h-auto block" />
            </figure>
          </div>
        )}

        {/* Body */}
        <div className="px-5 md:px-12 lg:px-20 py-14 md:py-20">
          <div className="max-w-3xl mx-auto">
            <div className="post-section mb-4">
              {post.intro.map((parts, i) =>
                i === 0 ? (
                  <Paragraph
                    key={i}
                    parts={parts}
                    className="font-paragraph text-dark-brown text-lg md:text-2xl leading-[1.6] mb-8"
                  />
                ) : (
                  <Paragraph key={i} parts={parts} />
                )
              )}
            </div>

            {post.sections.map((section) => (
              <section key={section.heading} className="post-section mt-12 md:mt-16">
                <h2 className="text-2xl md:text-4xl font-bold text-dark-brown leading-tight mb-6 md:mb-8">
                  {section.heading}
                </h2>
                {section.image && (
                  <figure className="mb-8 -mx-5 sm:mx-0 sm:rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src={section.image.src}
                      alt={section.image.alt}
                      loading="lazy"
                      className="w-full aspect-[16/9] object-cover"
                    />
                  </figure>
                )}
                {section.paragraphs.map((parts, i) => (
                  <Paragraph key={i} parts={parts} />
                ))}
              </section>
            ))}

            {post.closing && (
              <blockquote className="post-section mt-14 md:mt-20 border-l-4 border-light-brown pl-6 md:pl-8">
                <p className="text-2xl md:text-3xl font-bold text-dark-brown leading-snug">
                  {post.closing}
                </p>
              </blockquote>
            )}

            {/* CTA */}
            <div className="post-section mt-16 md:mt-20 rounded-2xl bg-[#1f3810] text-white p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              <div className="flex-1">
                <h2 className="text-2xl md:text-3xl font-bold mb-3">Experience Aarunya in person</h2>
                <p className="font-paragraph text-white/75 leading-relaxed">
                  Walk through Aira, Arna and Aura, and see how nature-led living
                  feels at Tukkuguda.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openEnquireModal?.()}
                className="shrink-0 rounded-full bg-light-brown text-[#14260b] font-bold uppercase tracking-[0.15em] text-sm px-7 py-4 hover:bg-milk-yellow transition-colors cursor-pointer"
              >
                Book a site visit
              </button>
            </div>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="px-5 md:px-12 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold uppercase text-dark-brown mb-8">
              More from the blog
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="group rounded-2xl overflow-hidden bg-white border border-dark-brown/10 shadow-md hover:shadow-xl transition-shadow"
                >
                  <img src={p.cover} alt={p.coverAlt} loading="lazy" className="w-full aspect-[16/9] object-cover" />
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-dark-brown leading-snug">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <LocationFooterSection />
    </div>
  );
};

export default BlogPostPage;
