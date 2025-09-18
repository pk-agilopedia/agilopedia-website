import React, { useRef, useEffect } from 'react';
import { ArrowRight, Calendar, User } from 'lucide-react';

interface BlogPostProps {
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  delay: number;
  url?: string;
}

const BlogPost: React.FC<BlogPostProps> = ({ title, excerpt, image, date, author, delay, url }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('opacity-100', 'translate-y-0');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className="group bg-white rounded-lg shadow-md overflow-hidden transition-all duration-500 opacity-0 translate-y-8 hover:shadow-xl"
    >
      <div className="overflow-hidden h-52">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <div className="flex items-center mr-4">
            <Calendar className="h-4 w-4 mr-1" />
            <span>{date}</span>
          </div>
          <div className="flex items-center">
            <User className="h-4 w-4 mr-1" />
            <span>{author}</span>
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-3 group-hover:text-primary-600 transition-colors">{title}</h3>
        <p className="text-gray-600 mb-4">{excerpt}</p>
        <a href={url || "/blog"} className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors">
          Read More <ArrowRight className="ml-2 h-4 w-4" />
        </a>
      </div>
    </div>
  );
};

const Blog: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const blogPosts = [
    {
      title: "Traditional Development vs Gen AI/LLM-Based Project Development",
      excerpt: "A comprehensive comparison of architecture, SDLC processes, and project management responsibilities using an e-commerce customer service system as a real-world example.",
      image: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg",
      date: "Jun 30, 2025",
      author: "Priyanka K",
      delay: 100,
      url: "/blog/traditional-vs-genai"
    },
    {
      title: "From Traditional PM to AI-Augmented Delivery: How AI Agents Are Transforming Project Management",
      excerpt: "Discover how AI agents are revolutionizing project management, from automating status updates to enabling proactive risk detection and transforming the role of project managers.",
      image: "https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      date: "June 20, 2025",
      author: "Priyanka K",
      delay: 100,
      url: "/blog/ai-agents-project-management"
    },
    {
      title: "Adapting Project Plans for LLM Projects: A Legal RAG Assistant Case Study",
      excerpt: "Traditional software delivery frameworks assume deterministic systems, but building solutions with Large Language Models introduces probabilistic behavior and unpredictable edge cases.",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      date: "June 17, 2025",
      author: "Priyanka K",
      delay: 100,
      url: "/blog/adapting-project-plans-llm"
    },
    {
      title: "Navigating the Challenges of Gen AI Project Management",
      excerpt: "Explore the unique challenges that Gen AI projects present and strategies to overcome them effectively.",
      image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      date: "January 12, 2025",
      author: "Priyanka K",
      delay: 200,
      url: "/blog/navigating-challenges"
    },
    {
      title: "Implementing Agile in Traditional Organizations: A Guide",
      excerpt: "Learn how to successfully introduce and scale Agile methodologies in organizations with established processes.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      date: "January 8, 2025",
      author: "Priyanka K",
      delay: 300,
      url: "/blog/implementing-agile"
    },
    {
      title: "The Future of SDLC: AI-Augmented Development Processes",
      excerpt: "Discover how artificial intelligence is transforming the software development lifecycle and what it means for teams.",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      date: "January 15, 2025",
      author: "Priyanka K",
      delay: 400,
      url: "/blog/future-of-sdlc"
    },
    {
      title: "Understanding ISO 9001 Certification: A Journey to Quality Excellence",
      excerpt: "Explore the significance of ISO 9001 certification and its impact on quality management systems.",
      image: "/images/blog/iso-9001/pexels-fauxels-3183197.jpg",
      date: "July 25, 2025",
      author: "Priyanka K",
      delay: 500,
      url: "/blog/iso-9001-certification"
    }
  ];

  return (
    <section id="blog" className="section bg-white">
      <div className="container">
        <div 
          ref={sectionRef}
          className="text-center mb-16 transition-all duration-500 opacity-0 translate-y-8"
        >
          <h2 className="section-title">Latest Insights</h2>
          <p className="section-subtitle">
            Stay updated with our latest articles, guides, and case studies on Agile methodologies,
            Gen AI projects, and software development best practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <BlogPost
              key={index}
              title={post.title}
              excerpt={post.excerpt}
              image={post.image}
              date={post.date}
              author={post.author}
              delay={post.delay}
              url={post.url}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="/blog/all-articles" 
            className="btn btn-secondary border-primary-600 text-primary-600 hover:bg-primary-50 rounded-md transition-all"
          >
            View All Articles <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;

export const blogPosts = [
  {
    title: "Traditional Development vs Gen AI/LLM-Based Project Development",
    excerpt: "A comprehensive comparison of architecture, SDLC processes, and project management responsibilities using an e-commerce customer service system as a real-world example.",
    image: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg",
    date: "Jun 30, 2025",
    author: "Priyanka K",
    delay: 100,
    url: "/blog/traditional-vs-genai"
  },
  {
    title: "From Traditional PM to AI-Augmented Delivery: How AI Agents Are Transforming Project Management",
    excerpt: "Discover how AI agents are revolutionizing project management, from automating status updates to enabling proactive risk detection and transforming the role of project managers.",
    image: "https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    date: "June 20, 2025",
    author: "Priyanka K",
    delay: 100,
    url: "/blog/ai-agents-project-management"
  },
  {
    title: "Adapting Project Plans for LLM Projects: A Legal RAG Assistant Case Study",
    excerpt: "Traditional software delivery frameworks assume deterministic systems, but building solutions with Large Language Models introduces probabilistic behavior and unpredictable edge cases.",
    image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    date: "June 17, 2025",
    author: "Priyanka K",
    delay: 100,
    url: "/blog/adapting-project-plans-llm"
  },
  {
    title: "Navigating the Challenges of Gen AI Project Management",
    excerpt: "Explore the unique challenges that Gen AI projects present and strategies to overcome them effectively.",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    date: "January 12, 2025",
    author: "Priyanka K",
    delay: 200,
    url: "/blog/navigating-challenges"
  },
  {
    title: "Implementing Agile in Traditional Organizations: A Guide",
    excerpt: "Learn how to successfully introduce and scale Agile methodologies in organizations with established processes.",
    image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    date: "January 8, 2025",
    author: "Priyanka K",
    delay: 300,
    url: "/blog/implementing-agile"
  },
  {
    title: "The Future of SDLC: AI-Augmented Development Processes",
    excerpt: "Discover how artificial intelligence is transforming the software development lifecycle and what it means for teams.",
    image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    date: "January 15, 2025",
    author: "Priyanka K",
    delay: 400,
    url: "/blog/future-of-sdlc"
  },
  {
    title: "Understanding ISO 9001 Certification: A Journey to Quality Excellence",
    excerpt: "Explore the significance of ISO 9001 certification and its impact on quality management systems.",
    image: "/images/blog/iso-9001/pexels-fauxels-3183197.jpg",
    date: "July 25, 2025",
    author: "Priyanka K",
    delay: 500,
    url: "/blog/iso-9001-certification"
  }
];