import React, { useState, useRef, useEffect } from 'react';
import { Search, Filter, Calendar, User, ArrowRight, BookOpen, Tag, Clock } from 'lucide-react';
import { blogPosts } from '../../components/sections/Blog';

interface BlogPost {
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  delay: number;
  category?: string;
  readTime?: string;
  url?: string;
}

const AllArticles: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, []);

  // Enhanced blog posts with additional metadata
  const enhancedPosts = blogPosts.map((post, index) => ({
    ...post,
    category: index % 3 === 0 ? 'Agile Transformation' : index % 3 === 1 ? 'AI & Automation' : 'Project Management',
    readTime: `${Math.floor(Math.random() * 5) + 3} min read`,
    tags: ['Agile', 'Leadership', 'Technology'].slice(0, Math.floor(Math.random() * 3) + 1)
  }));

  const categories = [...new Set(enhancedPosts.map(post => post.category))];

  const filteredPosts = enhancedPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = filterDate ? post.date.includes(filterDate) : true;
    const matchesCategory = selectedCategory ? post.category === selectedCategory : true;
    return matchesSearch && matchesDate && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sortBy === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime();
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    return 0;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setFilterDate('');
    setSelectedCategory('');
    setSortBy('newest');
  };

  // URL mapping to ensure correct links
  const getArticleUrl = (title: string): string => {
    if (title.includes('Traditional Development vs Gen AI')) {
      return '/blog/traditional-vs-genai';
    } else if (title.includes('Adapting Project Plans for LLM')) {
      return '/blog/adapting-project-plans-llm';
    } else if (title.includes('Navigating the Challenges')) {
      return '/blog/navigating-challenges';
    } else if (title.includes('Implementing Agile')) {
      return '/blog/implementing-agile';
    } else if (title.includes('Future of SDLC')) {
      return '/blog/future-of-sdlc';
    } else if (title.includes('AI-Augmented Delivery') || title.includes('AI Agents Are Transforming')) {
      return '/blog/ai-agents-project-management';
    } else if (title.includes('ISO 9001 Certification')) {
      return '/blog/iso-9001-certification';
    }
    return '/blog';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="bg-gradient-to-br from-primary-700 via-primary-600 to-accent-600 text-white py-20 pt-32"
      >
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <BookOpen className="h-5 w-5 mr-2 text-accent-400" />
              <span className="text-accent-400 font-medium">Knowledge Hub</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              All 
              <span className="text-accent-400"> Articles</span>
            </h1>
            <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover insights, best practices, and expert guidance on agile transformation, 
              project management, and the future of software delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-center">
                <div className="text-2xl font-bold">{enhancedPosts.length}</div>
                <div className="text-sm text-gray-200">Articles</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-center">
                <div className="text-2xl font-bold">{categories.length}</div>
                <div className="text-sm text-gray-200">Categories</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-center">
                <div className="text-2xl font-bold">Weekly</div>
                <div className="text-sm text-gray-200">New Content</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors"
                  />
                </div>

                {/* Category Filter */}
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 appearance-none"
                  >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Date Filter */}
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="month"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                  />
                </div>

                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 appearance-none"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="title">A-Z</option>
                  </select>
                </div>
              </div>

              {/* Active Filters & Clear */}
              {(searchTerm || filterDate || selectedCategory) && (
                <div className="mt-4 pt-4 border-t border-gray-200 flex flex-wrap items-center gap-3">
                  <span className="text-sm text-gray-600 font-medium">Active filters:</span>
                  {searchTerm && (
                    <span className="inline-flex items-center bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm">
                      Search: "{searchTerm}"
                    </span>
                  )}
                  {selectedCategory && (
                    <span className="inline-flex items-center bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">
                      {selectedCategory}
                    </span>
                  )}
                  {filterDate && (
                    <span className="inline-flex items-center bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full text-sm">
                      {filterDate}
                    </span>
                  )}
                  <button
                    onClick={clearFilters}
                    className="text-sm text-gray-500 hover:text-gray-700 underline ml-auto"
                  >
                    Clear all filters
                  </button>
                </div>
              )}

              {/* Results Count */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Showing <span className="font-semibold text-gray-900">{filteredPosts.length}</span> of{' '}
                  <span className="font-semibold text-gray-900">{enhancedPosts.length}</span> articles
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section bg-white">
        <div className="container">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {filteredPosts.map((post, index) => (
                <article 
                  key={`${post.title}-${index}`} 
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 cursor-pointer"
                  onClick={() => window.location.href = getArticleUrl(post.title)}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-accent-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta Info */}
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <div className="flex items-center mr-4">
                        <User className="h-4 w-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center mr-4">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(post.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {post.readTime}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-accent-600 transition-colors">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    {post.tags && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, tagIndex) => (
                          <span 
                            key={tagIndex}
                            className="inline-flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                          >
                            <Tag className="h-3 w-3 mr-1" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Click Indicator */}
                    <div className="flex items-center text-accent-600 group-hover:text-accent-700 font-semibold transition-colors">
                      <span>Click to Read Article</span>
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* No Results */
            <div className="text-center py-16">
              <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Articles Found</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                We couldn't find any articles matching your search criteria. Try adjusting your filters or search terms.
              </p>
              <button
                onClick={clearFilters}
                className="btn btn-accent rounded-full px-6 py-3"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AllArticles; 