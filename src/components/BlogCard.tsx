import React from 'react';
import { MessageSquare, User, Calendar } from 'lucide-react';
import { BlogPost } from '../types';
import { motion } from 'motion/react';

interface BlogCardProps {
  post: BlogPost;
  onReadMore: (postId: string) => void;
}

export default function BlogCard({ post, onReadMore }: BlogCardProps) {
  return (
    <article className="flex flex-col gap-5 bg-white pb-6 rounded-2xl overflow-hidden group transition-all" id={`blog-card-${post.id}`}>
      {/* Image with hover zoom */}
      <div className="overflow-hidden rounded-xl aspect-[3/2] relative bg-gray-100 shadow-xs cursor-pointer" onClick={() => onReadMore(post.id)}>
        <motion.img
          src={post.image}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute top-4 left-4 bg-[#017bfd] text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wide shadow-xs">
          {post.category}
        </div>
      </div>

      {/* Info & Metadata */}
      <div className="flex flex-col gap-3">
        {/* Date, Author, Comments */}
        <div className="flex items-center gap-4 text-[13px] text-[#017bfd] font-medium tracking-wide">
          <span className="flex items-center gap-1.5 hover:underline cursor-pointer">
            <Calendar className="w-3.5 h-3.5" />
            {post.date}
          </span>
          <span className="flex items-center gap-1.5 hover:underline cursor-pointer">
            <User className="w-3.5 h-3.5" />
            {post.author}
          </span>
          <span className="flex items-center gap-1.5 hover:underline cursor-pointer">
            <MessageSquare className="w-3.5 h-3.5" />
            {post.comments.length}
          </span>
        </div>

        {/* Title */}
        <h3 
          onClick={() => onReadMore(post.id)}
          className="text-xl sm:text-2xl font-display font-bold text-gray-900 leading-snug cursor-pointer hover:text-[#017bfd] transition-colors"
        >
          {post.title}
        </h3>

        {/* Short summary snippet */}
        <p className="text-gray-500 text-sm sm:text-base line-clamp-3 leading-relaxed">
          {post.content.split('\n')[0]}
        </p>

        {/* "Read more" Button exactly styled like screenshot */}
        <div className="pt-2">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => onReadMore(post.id)}
            className="bg-[#017bfd] text-white text-[13px] font-semibold tracking-wider uppercase px-6 py-3 rounded-md shadow-xs hover:bg-blue-600 hover:shadow-md transition-all cursor-pointer focus:outline-hidden"
          >
            Read more
          </motion.button>
        </div>
      </div>
    </article>
  );
}
