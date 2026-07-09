import React from 'react';
import { BlogPost, Comment } from '../types';
import { ArrowLeft, User, Calendar, MessageSquare, Send, Clock, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface BlogDetailProps {
  post: BlogPost;
  onBack: () => void;
  onAddComment: (postId: string, comment: Comment) => void;
}

export default function BlogDetail({ post, onBack, onAddComment }: BlogDetailProps) {
  const [commentAuthor, setCommentAuthor] = React.useState('');
  const [commentContent, setCommentContent] = React.useState('');
  const [commentError, setCommentError] = React.useState('');

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentContent.trim()) {
      setCommentError('Please fill out both your name and comment.');
      return;
    }

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      author: commentAuthor.trim(),
      content: commentContent.trim(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric'
      })
    };

    onAddComment(post.id, newComment);
    setCommentAuthor('');
    setCommentContent('');
    setCommentError('');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 cursor-pointer bg-white px-4 py-2.5 rounded-xl border border-gray-100 shadow-xs mb-8 hover:shadow-sm transition-all focus:outline-hidden"
          id="blog-back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </motion.button>

        {/* Article Container */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden"
          id={`blog-detail-${post.id}`}
        >
          {/* Main Hero Image */}
          <div className="relative aspect-[21/9] w-full bg-gray-100">
            <img
              src={post.image}
              alt={post.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="bg-[#017bfd] text-white text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-sm">
                {post.category}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            {/* Metadata bar */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 border-b border-gray-100 pb-6 mb-6 text-sm text-gray-500 font-medium">
              <span className="flex items-center gap-1.5 text-[#017bfd]">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                By {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
              <span className="flex items-center gap-1.5 ml-auto">
                <MessageSquare className="w-4 h-4 text-[#017bfd]" />
                {post.comments.length} Comments
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-gray-900 tracking-tight leading-tight mb-8">
              {post.title}
            </h1>

            {/* Content Body formatted elegantly */}
            <div className="prose max-w-none text-gray-700 leading-relaxed text-sm sm:text-base space-y-6">
              {post.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('###')) {
                  return (
                    <h3 key={index} className="text-lg sm:text-xl font-display font-bold text-gray-900 mt-8 mb-3">
                      {paragraph.replace('###', '').trim()}
                    </h3>
                  );
                }
                if (paragraph.startsWith('1.') || paragraph.startsWith('-')) {
                  const items = paragraph.split('\n');
                  return (
                    <ul key={index} className="list-disc pl-5 space-y-2 my-4">
                      {items.map((item, itemIdx) => (
                        <li key={itemIdx} className="text-gray-700">
                          {item.replace(/^(1\.\s*|\-\s*)/, '').trim()}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={index} className="text-gray-600">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>
        </motion.article>

          {/* Interactive Comments Container */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xs p-6 sm:p-10 mt-8">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 mb-8 flex items-center gap-2.5">
              <MessageSquare className="w-6 h-6 text-[#017bfd]" />
              <span>Discussion ({post.comments.length})</span>
            </h2>

            {/* Comments List */}
            <div className="space-y-6 mb-12">
              {post.comments.length > 0 ? (
                post.comments.map((comment) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 rounded-2xl bg-gray-50 border border-gray-100 flex gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-[#017bfd] flex items-center justify-center font-bold text-sm shrink-0 uppercase">
                      {comment.author.charAt(0)}
                    </div>
                    <div className="flex-grow">
                      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                        <span className="font-semibold text-gray-900 text-sm sm:text-base">{comment.author}</span>
                        <span className="text-xs text-gray-400 font-mono">{comment.date}</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{comment.content}</p>
                    </div>
                  </motion.div>
                ))
              ) : (
                <p className="text-gray-400 italic text-sm">No comments yet. Be the first to share your thoughts!</p>
              )}
            </div>

            {/* Leave a Comment Form */}
            <div className="border-t border-gray-100 pt-8">
              <h3 className="text-lg font-display font-bold text-gray-900 mb-4">Leave a Comment</h3>
              <form onSubmit={handleSubmitComment} className="space-y-4">
                {commentError && (
                  <p className="text-xs font-semibold text-red-500 bg-red-50 px-3 py-2 rounded-lg border border-red-100">
                    {commentError}
                  </p>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. John Doe"
                      value={commentAuthor}
                      onChange={(e) => setCommentAuthor(e.target.value)}
                      className="w-full text-sm py-3 px-4 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#017bfd] focus:ring-2 focus:ring-blue-100/50 transition-all text-gray-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Comment
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write your constructive thoughts..."
                    value={commentContent}
                    onChange={(e) => setCommentContent(e.target.value)}
                    className="w-full text-sm py-3 px-4 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#017bfd] focus:ring-2 focus:ring-blue-100/50 transition-all text-gray-800"
                  />
                </div>

                <div className="pt-2">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="bg-[#017bfd] text-white text-[13px] font-bold tracking-wider uppercase px-6 py-3.5 rounded-xl shadow-xs hover:bg-blue-600 hover:shadow-md transition-all cursor-pointer flex items-center gap-2 focus:outline-hidden"
                  >
                    <Send className="w-4 h-4" />
                    <span>Post Comment</span>
                  </motion.button>
                </div>
              </form>
            </div>
          </div>
      </div>
    </div>
  );
}
