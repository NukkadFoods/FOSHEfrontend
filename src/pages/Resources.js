import React, { useState } from 'react';

const Resources = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      category: 'safety',
      title: 'The Future of Workplace Safety in a Post-Pandemic World',
      excerpt: 'Exploring how safety protocols must evolve to address new challenges and employee expectations in the modern workplace.',
      image: 'https://images.unsplash.com/photo-1581093196278-c3a79eacad06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2023-06-15',
      readTime: '5 min read',
      author: 'FOSHE Team'
    },
    {
      id: 2,
      category: 'sustainability',
      title: 'Integrating ESG Principles into Your Safety Strategy',
      excerpt: 'How environmental, social, and governance factors are reshaping occupational health and safety practices.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2023-05-28',
      readTime: '7 min read',
      author: 'FOSHE Team'
    },
    {
      id: 3,
      category: 'culture',
      title: 'Behavioral Safety: Engaging Employees in Risk Prevention',
      excerpt: 'Practical approaches to foster a culture where safety becomes everyone\'s responsibility and daily priority.',
      image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2023-04-10',
      readTime: '4 min read',
      author: 'FOSHE Team'
    },
    {
      id: 4,
      category: 'training',
      title: 'Effective Safety Training: Beyond Compliance to Engagement',
      excerpt: 'Transforming traditional safety training into engaging, memorable experiences that drive real behavioral change.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2023-03-22',
      readTime: '6 min read',
      author: 'FOSHE Team'
    },
    {
      id: 5,
      category: 'safety',
      title: 'Digital Transformation in HSE Management',
      excerpt: 'Leveraging technology to enhance safety performance, streamline reporting, and improve decision-making.',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2023-02-14',
      readTime: '8 min read',
      author: 'FOSHE Team'
    },
    {
      id: 6,
      category: 'sustainability',
      title: 'Green Safety: Environmental Sustainability in Workplace Safety',
      excerpt: 'Aligning safety practices with environmental goals to create truly sustainable workplace operations.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2023-01-30',
      readTime: '5 min read',
      author: 'FOSHE Team'
    }
  ];

  const resources = [
    {
      title: 'HSE Audit Checklist',
      type: 'PDF Guide',
      description: 'Comprehensive checklist for conducting thorough health, safety, and environmental audits.',
      downloadUrl: '#',
      icon: 'fas fa-file-alt'
    },
    {
      title: 'Incident Investigation Template',
      type: 'Excel Template',
      description: 'Structured template for conducting thorough incident investigations and root cause analysis.',
      downloadUrl: '#',
      icon: 'fas fa-search'
    },
    {
      title: 'Safety Training Matrix',
      type: 'PDF Template',
      description: 'Track and manage safety training requirements across your organization.',
      downloadUrl: '#',
      icon: 'fas fa-graduation-cap'
    },
    {
      title: 'Risk Assessment Framework',
      type: 'PDF Guide',
      description: 'Step-by-step guide to conducting effective workplace risk assessments.',
      downloadUrl: '#',
      icon: 'fas fa-exclamation-triangle'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Resources', count: blogPosts.length },
    { id: 'safety', name: 'Safety', count: blogPosts.filter(post => post.category === 'safety').length },
    { id: 'sustainability', name: 'Sustainability', count: blogPosts.filter(post => post.category === 'sustainability').length },
    { id: 'culture', name: 'Culture', count: blogPosts.filter(post => post.category === 'culture').length },
    { id: 'training', name: 'Training', count: blogPosts.filter(post => post.category === 'training').length }
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Resources & Knowledge Hub</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Expert insights, practical guides, and industry resources to enhance your safety program
            </p>
          </div>
        </div>
      </section>

      {/* Free Downloads Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Free Downloads</h2>
            <p className="text-xl text-gray-600">
              Essential tools and templates to jumpstart your safety initiatives
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="text-center mb-4">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className={`${resource.icon} text-2xl text-blue-600`}></i>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {resource.type}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{resource.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{resource.description}</p>
                <a 
                  href={resource.downloadUrl}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-300 block text-center"
                >
                  Download Free
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Insights</h2>
            <p className="text-xl text-gray-600">
              Stay informed with our expert analysis and industry updates
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <span>{post.readTime}</span>
                    <span className="mx-2">•</span>
                    <span className="capitalize">{post.category}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 hover:text-blue-600 transition-colors duration-300">
                    <a href="#">{post.title}</a>
                  </h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">By {post.author}</span>
                    <a href="#" className="text-blue-600 font-medium inline-flex items-center hover:text-blue-700 transition-colors duration-300">
                      Read more <i className="fas fa-arrow-right ml-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest safety insights, industry updates, and exclusive resources.
          </p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Resources;
