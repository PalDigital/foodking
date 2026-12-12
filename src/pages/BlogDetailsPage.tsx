import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MessageSquare, User } from 'lucide-react';
import { BLOG_POSTS } from '../data/catalog';
import { PageBanner } from '../components/PageBanner';
import { FoodImage } from '../components/FoodImage';

export const BlogDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];
  const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  const [comments, setComments] = useState([
    {
      name: 'Siddharth Rao',
      date: 'December 5, 2026',
      text: 'Tried the 24-hour buttermilk chicken bucket last weekend—the crunch really does hold up all the way home!',
    },
  ]);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;
    setComments((prev) => [
      { name: commentName.trim(), date: 'Just now', text: commentText.trim() },
      ...prev,
    ]);
    setCommentName('');
    setCommentText('');
  };

  return (
    <>
      <PageBanner title={post.title} subtitle={post.category} breadcrumb="Article" />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Article Content */}
            <article className="lg:col-span-8">
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#D12525] hover:underline mb-6"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back to Journal
              </Link>

              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#F7F5F2] mb-6">
                <FoodImage
                  src={post.image}
                  alt={post.title}
                  focalClass={post.focalClass}
                  className="w-full h-full"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B6B73] pb-6 border-b border-black/8">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#161618]">
                  <User className="w-3.5 h-3.5 text-[#D12525]" aria-hidden="true" />
                  {post.author} ({post.authorRole})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>

              <div className="mt-6 space-y-5 text-base text-[#3F3F46] leading-relaxed">
                <p className="text-lg font-medium text-[#161618]">{post.excerpt}</p>
                {post.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Comments Section */}
              <div className="mt-12 pt-10 border-t border-black/10">
                <h3 className="font-display text-2xl font-bold uppercase text-[#161618] flex items-center gap-2 mb-6">
                  <MessageSquare className="w-5 h-5 text-[#D12525]" aria-hidden="true" />
                  Reader Discussion ({comments.length})
                </h3>

                <div className="space-y-4 mb-8">
                  {comments.map((c, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-[#F7F5F2] border border-black/5">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <strong className="text-[#161618]">{c.name}</strong>
                        <span className="text-[#6B6B73]">{c.date}</span>
                      </div>
                      <p className="text-sm text-[#52525B]">{c.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddComment} className="p-6 rounded-2xl bg-[#F7F5F2] space-y-4">
                  <h4 className="font-display text-xl font-bold uppercase text-[#161618]">
                    Leave a Comment
                  </h4>
                  <input
                    type="text"
                    required
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-4 py-2.5 rounded-lg bg-white border border-black/12 text-sm focus:outline-none focus:border-[#D12525]"
                  />
                  <textarea
                    rows={3}
                    required
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Share your thoughts on this dish or technique..."
                    className="w-full px-4 py-2.5 rounded-lg bg-white border border-black/12 text-sm focus:outline-none focus:border-[#D12525]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-xs font-bold uppercase tracking-wide transition-colors"
                  >
                    Post Comment
                  </button>
                </form>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-2xl bg-[#F7F5F2] border border-black/8">
                <h3 className="font-display text-2xl font-bold uppercase text-[#161618] mb-4">
                  More Kitchen Notes
                </h3>
                <div className="space-y-4">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      to={`/blog/${item.slug}`}
                      className="flex gap-3 items-center group"
                    >
                      <div className="w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-white">
                        <FoodImage src={item.image} alt={item.title} className="w-full h-full" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase text-[#D12525]">
                          {item.category}
                        </p>
                        <h4 className="text-sm font-bold text-[#161618] group-hover:text-[#D12525] line-clamp-2 transition-colors">
                          {item.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-[#161618] text-white">
                <h3 className="font-display text-2xl font-bold uppercase text-[#FFB936] mb-2">
                  Craving Something Fresh?
                </h3>
                <p className="text-sm text-white/75 mb-5">
                  Order our featured fried chicken, burgers, and wood-fired pizzas straight from the kitchen.
                </p>
                <Link
                  to="/shop"
                  className="block w-full py-3 rounded-lg bg-[#D12525] hover:bg-[#B01C1C] text-white text-center text-xs font-bold uppercase tracking-wide transition-colors"
                >
                  Order Online Now
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};
