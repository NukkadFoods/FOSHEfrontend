import React from 'react';

const Blog = () => {
  const blogPosts = [
    {
      image: 'https://images.unsplash.com/photo-1581093196278-c3a79eacad06?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      date: 'June 15, 2023',
      readTime: '5 min read',
      title: 'The Future of Workplace Safety in a Post-Pandemic World',
      description: 'Exploring how safety protocols must evolve to address new challenges and employee expectations.'
    },
    {
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      date: 'May 28, 2023',
      readTime: '7 min read',
      title: 'Integrating ESG Principles into Your Safety Strategy',
      description: 'How environmental, social, and governance factors are reshaping occupational health and safety.'
    },
    {
      image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      date: 'April 10, 2023',
      readTime: '4 min read',
      title: 'Behavioral Safety: Engaging Employees in Risk Prevention',
      description: 'Practical approaches to foster a culture where safety becomes everyone\'s responsibility.'
    }
  ];

  return (
    <section id="resources" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Latest Insights</h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            Stay informed with our expert analysis and industry updates.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src={post.image} alt="Blog post" className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.description}</p>
                <a href="#" className="text-blue-600 font-medium inline-flex items-center">
                  Read more <i className="fas fa-arrow-right ml-2"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="#" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition duration-300">
            View All Resources <i className="fas fa-chevron-right ml-2"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;
