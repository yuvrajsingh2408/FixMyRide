import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaSearch, FaFolderOpen, FaClock, FaArrowLeft, FaUser, FaShareAlt } from 'react-icons/fa';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "FixMyRide Blog | Industry Insights";
    fetchPosts();
  }, []);

  const fetchPosts = async (query = '') => {
    setLoading(true);
    try {
      const res = await axios.get(`/api/v1/public/blog?search=${query}`);
      setPosts(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchPosts(search);
  };

  const openPostDetails = async (slug) => {
    setLoading(true);
    try {
      const res = await axios.get(`/api/v1/public/blog/${slug}`);
      setSelectedPost(res.data.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  if (selectedPost) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        {/* Back button */}
        <button onClick={() => setSelectedPost(null)} className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-orange-500 transition-colors">
          <FaArrowLeft size={10} />
          <span>Back to Articles</span>
        </button>

        {/* Article Headers */}
        <div className="space-y-4">
          <span className="px-2 py-0.5 bg-orange-50 text-orange-600 text-[10px] font-black rounded uppercase">
            {selectedPost.category}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
            {selectedPost.title}
          </h1>
          <div className="flex gap-4 items-center text-xs text-slate-400 font-semibold border-b border-slate-100 pb-4">
            <span className="flex items-center gap-1">
              <FaUser size={10} />
              <span>{selectedPost.author?.name || 'FixMyRide'}</span>
            </span>
            <span className="flex items-center gap-1">
              <FaClock size={10} />
              <span>{selectedPost.readingTime}</span>
            </span>
          </div>
        </div>

        {/* Content body */}
        <div className="prose dark:prose-invert text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-medium space-y-4">
          {selectedPost.content.split('\n').map((para, i) => {
            if (para.startsWith('###')) {
              return <h3 key={i} className="text-lg font-black text-slate-800 dark:text-white pt-3">{para.replace('###', '')}</h3>;
            }
            if (para.startsWith('1.')) {
              return <p key={i} className="pl-4 font-bold text-orange-600">{para}</p>;
            }
            return <p key={i}>{para}</p>;
          })}
        </div>

        {/* Share buttons */}
        <div className="border-t border-slate-100 pt-6 flex gap-4 items-center text-xs font-bold text-slate-400">
          <FaShareAlt size={12} />
          <span>Share:</span>
          <button onClick={() => alert('Article link copied to clipboard!')} className="hover:text-orange-500 transition-colors">Copy Link</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Blog header */}
      <div className="text-center max-w-xl mx-auto space-y-4">
        <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">SaaS & Towing Editorial</h1>
        <p className="text-sm text-slate-400 font-medium">Insights and guidelines to manage fleets, vehicle health metrics, and emergency roadside dispatches.</p>
        
        {/* Search bar */}
        <form onSubmit={handleSearchSubmit} className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs max-w-md mx-auto">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search articles..." className="flex-1 px-4 py-2 text-xs bg-transparent focus:outline-none" />
          <button type="submit" className="bg-orange-500 hover:bg-orange-600 px-4 text-white flex items-center justify-center transition-colors">
            <FaSearch size={12} />
          </button>
        </form>
      </div>

      {/* Grid listing */}
      {loading ? (
        <p className="text-center text-xs text-slate-400 font-semibold">Loading editorial content...</p>
      ) : posts.length === 0 ? (
        <p className="text-center text-xs text-slate-400 font-semibold">No articles matched your search.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl overflow-hidden shadow-xs hover:scale-[1.01] transition-all flex flex-col justify-between">
              <div className="p-6 space-y-4">
                <span className="px-2 py-0.5 bg-orange-50 text-orange-600 text-[10px] font-black rounded uppercase">
                  {post.category}
                </span>
                <h3 className="text-lg font-black text-slate-800 dark:text-white line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium line-clamp-3 leading-relaxed">
                  {post.summary}
                </p>
              </div>
              <div className="px-6 py-4 border-t border-slate-50 dark:border-slate-800/50 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                  <FaClock size={8} />
                  <span>{post.readingTime}</span>
                </span>
                <button onClick={() => openPostDetails(post.slug)} className="text-orange-500 hover:text-orange-600 text-xs font-black flex items-center gap-1 cursor-pointer">
                  <span>Read Article</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Blog;
