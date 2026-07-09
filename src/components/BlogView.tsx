import React from 'react';
import { BlogPost } from '../types';
import BlogCard from './BlogCard';
import StatsSection from './StatsSection';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal } from 'lucide-react';

interface BlogViewProps {
  posts: BlogPost[];
  onReadMore: (postId: string) => void;
}

export default function BlogView({ posts, onReadMore }: BlogViewProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [searchQuery, setSearchQuery] = React.useState<string>('');

  // Extract all unique categories
  const categories = ['All', ...Array.from(new Set(posts.map((post) => post.category)))];

  // Filter posts based on category and search query
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white min-h-screen">
      {/* Blog Hero Heading Area matching screenshot */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#017bfd] uppercase block mb-2"
        >
          Blog
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-display font-extrabold text-gray-900 tracking-tight"
        >
          Recent Blog
        </motion.h1>
      </div>

      {/* Dynamic Filters and Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-gray-50 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between border border-gray-100">
          {/* Categories Tab slider */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto scrollbar-none pb-2 md:pb-0">
            <SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0 hidden md:block" />
            <div className="flex gap-1.5">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-xs font-semibold py-2 px-4 rounded-xl cursor-pointer transition-all shrink-0 focus:outline-hidden ${
                    selectedCategory === category
                      ? 'bg-[#017bfd] text-white shadow-xs'
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search blog articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs font-medium py-3 pl-10 pr-4 bg-white rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#017bfd] focus:ring-2 focus:ring-blue-100/50 transition-all text-gray-800"
            />
          </div>
        </div>
      </div>

      {/* Blog Cards List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <BlogCard post={post} onReadMore={onReadMore} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-gray-500 font-medium">No blog posts found matching your filters.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 text-xs font-semibold text-[#017bfd] hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>

      {/* Stats footer (matches the screenshot placement) */}
      <StatsSection />
    </div>
  );
}
