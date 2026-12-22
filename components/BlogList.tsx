import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface Blog {
  id: number;
  heading: string;
  excerpt: string;
  image: string;
  link: string;
}

interface BlogCardProps {
  blog: Blog;
  index: number;
  categoryLabel?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog, index, categoryLabel }) => {
  const cardRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <article
      ref={cardRef}
      className={`relative group p-3 bg-white rounded-3xl overflow-hidden transition-all duration-500 border border-archive-charcoal/10 hover:bg-archive-charcoal flex flex-col md:flex-row reveal ${
        isVisible ? "active" : ""
      }`}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
    >
      {/* Left Side: Content */}
      <div className="relative flex-1 p-5 md:p-9 flex flex-col justify-center z-10">
        {categoryLabel && (
          <div className="mb-3">
            <span className="inline-block px-3 py-1 rounded-full bg-archive-clay/10 group-hover:bg-archive-clay/20 text-archive-clay text-[11px] font-black uppercase tracking-[0.18em]">
              Intex {categoryLabel}
            </span>
          </div>
        )}
        <h2 className="text-xl md:text-2xl font-black text-archive-charcoal group-hover:text-white mb-4 leading-snug tracking-tight transition-colors duration-300">
          {blog.heading}
        </h2>
        <p className="text-archive-charcoal/70 group-hover:text-white/75 mb-6 line-clamp-2 text-[14px] md:text-base leading-relaxed transition-colors duration-300">
          {blog.excerpt}
        </p>
        <div>
          <Link
            to={blog.link}
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-archive-charcoal group-hover:bg-archive-clay text-white text-xs font-black uppercase tracking-[0.2em] rounded-xl transition-all"
          >
            <span>Read Full</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Right Side: Image */}
      <div className="w-full md:w-[380px] relative overflow-hidden rounded-2xl shrink-0 bg-archive-cream/40 flex items-center justify-center">
        <img
          src={blog.image}
          alt={blog.heading}
          className="w-full h-auto block"
          loading="lazy"
          decoding="async"
        />
      </div>
    </article>
  );
};

interface BlogListProps {
  blogs: Blog[];
  activeCategory?: string;
}

export default function BlogList({ blogs, activeCategory }: BlogListProps) {
  return (
    <div className="space-y-6">
      {blogs.map((blog, index) => (
        <BlogCard
          key={`${activeCategory || "all"}-${blog.id}`}
          blog={blog}
          index={index}
          categoryLabel={activeCategory}
        />
      ))}
    </div>
  );
}
