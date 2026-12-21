import { useEffect, useRef, useState } from "react";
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
import ProjectAccessModal from "../components/ProjectAccessModal";
import { getVillaById } from "../constants/villaDetails";

gsap.registerPlugin(ScrollTrigger);

const PARAGRAPH_CLASS =
  "font-paragraph text-[#2f3d1f] text-base md:text-[1.125rem] leading-[1.85] mb-6";
const LEAD_PARAGRAPH_CLASS =
  "font-paragraph text-dark-brown text-lg md:text-2xl leading-[1.6] mb-8";

const Paragraph = ({ parts, className = PARAGRAPH_CLASS, onVillaLink }) => (
  <p className={className}>
    {parts.map((part, i) =>
      typeof part === "string" ? (
        part
      ) : (
        <Link
          key={i}
          to={part.to}
          onClick={(e) => onVillaLink?.(e, part.to)}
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
  const { isVerified } = useEnquiry();
  const containerRef = useRef(null);
  const [pendingVillaId, setPendingVillaId] = useState(null);

  // Villa pages are gated site-wide (home cards, Plans menu, site scan):
  // visitors who haven't submitted the access form see it first.
  const handleVillaLink = (e, to) => {
    const match = /^\/villa\/([^/?#]+)/.exec(to);
    if (!match || isVerified) return;
    e.preventDefault();
    setPendingVillaId(match[1]);
  };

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
              {post.intro.map((parts, i) => (
                <Paragraph
                  key={i}
                  parts={parts}
                  onVillaLink={handleVillaLink}
                  className={i === 0 ? LEAD_PARAGRAPH_CLASS : PARAGRAPH_CLASS}
                />
              ))}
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
                  <Paragraph key={i} parts={parts} onVillaLink={handleVillaLink} />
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

      <ProjectAccessModal
        isOpen={Boolean(pendingVillaId)}
        onClose={() => setPendingVillaId(null)}
        pendingVillaId={pendingVillaId}
        villaName={getVillaById(pendingVillaId)?.name || ""}
        title="Exclusive Access"
        subtitle="Please enter your name, phone number, and email to view villa details."
      />

      <LocationFooterSection />
    </div>
  );
};

export default BlogPostPage;
