import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/catalog';
import { PageBanner } from '../components/PageBanner';
import { FoodImage } from '../components/FoodImage';

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((b) => b.category)))];

  const posts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <PageBanner
        title="Culinary Journal"
        subtitle="Kitchen stories, fermentation notes, and recipes from the FoodKing culinary team."
        breadcrumb="Blog"
      />

      <section className="py-12 lg:py-16 bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#D12525] text-white'
                    : 'bg-white text-[#161618] border border-black/10 hover:bg-black/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-black/8 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <Link to={`/blog/${post.slug}`} className="aspect-[16/9] bg-[#F7F5F2] overflow-hidden block">
                  <FoodImage
                    src={post.image}
                    alt={post.title}
                    focalClass={post.focalClass}
                    className="w-full h-full hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6B73] mb-2">
                    <span className="font-bold text-[#D12525] uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {post.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link to={`/blog/${post.slug}`}>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#161618] hover:text-[#D12525] transition-colors">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="mt-3 text-sm text-[#6B6B73] leading-relaxed flex-1">
                    {post.excerpt}
                  </p>

                  <div className="mt-5 pt-4 border-t border-black/8 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#161618]">
                      By {post.author}
                    </span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#D12525] hover:underline"
                    >
                      Read Article <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
