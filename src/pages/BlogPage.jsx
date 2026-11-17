import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import NavBar from "../components/NavBar";
import LocationFooterSection from "../sections/LocationFooterSection";
import useSeo from "../hooks/useSeo";
import { SEO } from "../constants/seo";
import { getSortedPosts, formatPostDate, getReadingMinutes } from "../constants/blog";

const PostMeta = ({ post, light = false }) => (
  <div
    className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm uppercase tracking-[0.2em] font-paragraph ${
      light ? "text-white/70" : "text-mid-brown"
    }`}
  >
    <span>{post.category}</span>
    <span aria-hidden="true">•</span>
    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
    <span aria-hidden="true">•</span>
    <span>{getReadingMinutes(post)} min read</span>
  </div>
);

const BlogPage = () => {
  useSeo(SEO.blog);
  const containerRef = useRef(null);
  const posts = getSortedPosts();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useGSAP(
    () => {
      gsap.from(".blog-reveal", {
        y: 32,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-milk min-h-screen w-full overflow-x-hidden">
      <NavBar />

      {/* Header */}
      <section className="bg-[#1f3810] w-full pt-32 md:pt-40 pb-14 md:pb-20 px-5 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <span className="blog-reveal block text-light-brown text-xs md:text-sm uppercase tracking-[0.4em] font-paragraph mb-4">
            Stories from Aarunya
          </span>
          <h1 className="blog-reveal text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase text-white leading-[1.05] tracking-tight">
            Blog
          </h1>
          <p className="blog-reveal mt-6 md:mt-8 max-w-2xl text-white/75 text-base md:text-lg leading-relaxed font-paragraph">
            Perspectives on nature-led living, thoughtful design and the evolving
            meaning of luxury at Aarunya Villas, Tukkuguda.
          </p>
        </div>
      </section>

      <section className="px-5 md:px-12 lg:px-20 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          {/* Use only as many desktop columns as there are posts (max 3) so a
              short list fills the row instead of leaving empty columns. */}
          <div
            className={`grid sm:grid-cols-2 ${
              posts.length >= 3 ? "lg:grid-cols-3" : posts.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-1 lg:max-w-3xl"
            } gap-6 md:gap-8`}
          >
            {posts.map((post, index) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="blog-reveal group flex flex-col rounded-2xl overflow-hidden bg-white border border-dark-brown/10 shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative overflow-hidden aspect-[16/9]">
                  <img
                    src={post.cover}
                    alt={post.coverAlt}
                    loading={index < 3 ? "eager" : "lazy"}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  {index === 0 && (
                    <span className="inline-block self-start mb-4 px-3 py-1 rounded-full bg-dark-brown text-milk text-[10px] uppercase tracking-[0.25em] font-paragraph">
                      Latest
                    </span>
                  )}
                  <h2 className="text-xl font-bold text-dark-brown leading-snug mb-3">
                    {post.title}
                  </h2>
                  <p className="font-paragraph text-[#3a4a25] text-sm leading-relaxed mb-5 flex-1">
                    {post.excerpt}
                  </p>
                  <PostMeta post={post} />
                  <span className="mt-6 inline-flex items-center gap-2 text-dark-brown font-bold uppercase tracking-[0.15em] text-xs">
                    Read article
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LocationFooterSection />
    </div>
  );
};

export { PostMeta };
export default BlogPage;
