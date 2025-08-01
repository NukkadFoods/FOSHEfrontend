import React from 'react';
import { useParams } from 'react-router-dom';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  
  const serviceDetails = {
    'hse-consultancy': {
      title: 'HSE Consultancy',
      hero: 'Comprehensive Health, Safety & Environmental Consulting',
      description: 'Expert guidance to ensure compliance and excellence in workplace safety.',
      sections: [
        {
          title: 'What We Offer',
          content: 'Comprehensive HSE audits, gap assessments, compliance reviews, and strategic safety planning.'
        },
        {
          title: 'Who It\'s For',
          content: 'Organizations seeking to improve safety performance, ensure regulatory compliance, and build robust safety management systems.'
        },
        {
          title: 'Expected Outcomes',
          content: 'Reduced workplace incidents, improved compliance, enhanced safety culture, and measurable ROI on safety investments.'
        }
      ]
    },
    'training-workshops': {
      title: 'Training & Workshops',
      hero: 'Interactive Safety Training Programs',
      description: 'Building safety awareness and skills across your organization.',
      sections: [
        {
          title: 'What We Offer',
          content: 'Behavioral safety training, emergency response, fire safety, leadership development, and custom safety programs.'
        },
        {
          title: 'Who It\'s For',
          content: 'Teams and leaders at all levels who want to build a strong safety culture and improve safety performance.'
        },
        {
          title: 'Expected Outcomes',
          content: 'Enhanced safety awareness, improved incident reporting, stronger safety leadership, and sustained behavioral change.'
        }
      ]
    },
    'webinars-speaking': {
      title: 'Webinars & Speaking',
      hero: 'Expert Safety Leadership Content',
      description: 'Engaging sessions on safety leadership and culture transformation.',
      sections: [
        {
          title: 'What We Offer',
          content: 'Live webinars, keynote speaking, safety leadership sessions, and industry-specific content delivery.'
        },
        {
          title: 'Who It\'s For',
          content: 'Safety professionals, organizational leaders, and industry associations seeking expert insights and thought leadership.'
        },
        {
          title: 'Expected Outcomes',
          content: 'Increased safety knowledge, leadership development, networking opportunities, and access to industry best practices.'
        }
      ]
    },
    'sustainability-esg': {
      title: 'Sustainability & ESG',
      hero: 'Environmental, Social & Governance Excellence',
      description: 'Strategic guidance for sustainable business practices.',
      sections: [
        {
          title: 'What We Offer',
          content: 'ESG strategy development, sustainability reporting, carbon footprint assessment, and green initiative planning.'
        },
        {
          title: 'Who It\'s For',
          content: 'Organizations committed to sustainable practices and ESG compliance for stakeholder value creation.'
        },
        {
          title: 'Expected Outcomes',
          content: 'Improved ESG performance, enhanced stakeholder confidence, regulatory compliance, and competitive advantage.'
        }
      ]
    }
  };

  const service = serviceDetails[serviceId] || serviceDetails['hse-consultancy'];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{service.title}</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">{service.hero}</p>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 mb-12">{service.description}</p>
            
            {service.sections.map((section, index) => (
              <div key={index} className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                <p className="text-gray-700">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">Contact us to discuss your specific needs.</p>
          <a href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition duration-300">
            Enquire Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
