import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div className="bg-blue-50 p-6 rounded-lg mb-8">
              <p className="text-gray-700 mb-4">
                <strong>Effective Date:</strong> January 1, 2024
              </p>
              <p className="text-gray-700">
                <strong>Last Updated:</strong> January 1, 2024
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Introduction</h2>
            <p className="text-gray-700 mb-6">
              Factor of Safety, Health & Environment (FOSHE) ("we," "our," or "us") is committed to protecting 
              your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your 
              information when you visit our website, use our services, or interact with us.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Information We Collect</h2>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">2.1 Personal Information</h3>
            <p className="text-gray-700 mb-4">We may collect personal information that you provide directly to us, including:</p>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>Name and contact information (email, phone, address)</li>
              <li>Company or organization details</li>
              <li>Professional certifications and experience</li>
              <li>Training records and completion certificates</li>
              <li>Payment and billing information</li>
              <li>Communication preferences</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">2.2 Automatically Collected Information</h3>
            <p className="text-gray-700 mb-4">When you visit our website, we may automatically collect:</p>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>IP address and device information</li>
              <li>Browser type and version</li>
              <li>Pages visited and time spent on our site</li>
              <li>Referring website information</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">3. How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">We use the information we collect for various purposes, including:</p>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>Providing and improving our safety consulting services</li>
              <li>Delivering training programs and certifications</li>
              <li>Processing payments and managing accounts</li>
              <li>Communicating with you about our services</li>
              <li>Sending newsletters and marketing communications (with consent)</li>
              <li>Analyzing website usage and improving user experience</li>
              <li>Complying with legal obligations</li>
              <li>Protecting against fraud and security threats</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Information Sharing and Disclosure</h2>
            <p className="text-gray-700 mb-4">We may share your information in the following circumstances:</p>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-4">4.1 Service Providers</h3>
            <p className="text-gray-700 mb-4">
              We may share information with third-party service providers who assist us in operating our 
              business, such as payment processors, email service providers, and cloud hosting services.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">4.2 Legal Requirements</h3>
            <p className="text-gray-700 mb-4">
              We may disclose information when required by law, court order, or government request, or 
              when we believe disclosure is necessary to protect our rights or the safety of others.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-4">4.3 Business Transfers</h3>
            <p className="text-gray-700 mb-6">
              In the event of a merger, acquisition, or sale of assets, your information may be transferred 
              to the new entity.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Data Security</h2>
            <p className="text-gray-700 mb-4">
              We implement appropriate technical and organizational measures to protect your personal 
              information against unauthorized access, alteration, disclosure, or destruction. These include:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>SSL encryption for data transmission</li>
              <li>Secure data storage and access controls</li>
              <li>Regular security assessments and updates</li>
              <li>Employee training on data protection</li>
              <li>Incident response procedures</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Cookies and Tracking Technologies</h2>
            <p className="text-gray-700 mb-4">
              We use cookies and similar technologies to enhance your browsing experience. You can control 
              cookie settings through your browser preferences. Types of cookies we use include:
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li><strong>Essential Cookies:</strong> Required for website functionality</li>
              <li><strong>Analytics Cookies:</strong> Help us understand website usage</li>
              <li><strong>Marketing Cookies:</strong> Used for targeted advertising (with consent)</li>
              <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Your Rights and Choices</h2>
            <p className="text-gray-700 mb-4">Depending on your location, you may have certain rights regarding your personal information:</p>
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li><strong>Access:</strong> Request copies of your personal information</li>
              <li><strong>Correction:</strong> Request correction of inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information</li>
              <li><strong>Portability:</strong> Request transfer of your information</li>
              <li><strong>Objection:</strong> Object to certain processing activities</li>
              <li><strong>Withdrawal:</strong> Withdraw consent where applicable</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Data Retention</h2>
            <p className="text-gray-700 mb-6">
              We retain your personal information for as long as necessary to fulfill the purposes outlined 
              in this policy, comply with legal obligations, resolve disputes, and enforce our agreements. 
              Training records may be retained longer as required by regulatory standards.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">9. International Data Transfers</h2>
            <p className="text-gray-700 mb-6">
              If you are located outside the country where our servers are located, your information may be 
              transferred across borders. We ensure appropriate safeguards are in place for such transfers.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">10. Children's Privacy</h2>
            <p className="text-gray-700 mb-6">
              Our services are not directed to individuals under 18 years of age. We do not knowingly collect 
              personal information from children under 18. If we become aware of such collection, we will 
              delete the information promptly.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">11. Third-Party Links</h2>
            <p className="text-gray-700 mb-6">
              Our website may contain links to third-party websites. We are not responsible for the privacy 
              practices of these external sites. We encourage you to review their privacy policies.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">12. Changes to This Policy</h2>
            <p className="text-gray-700 mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any material changes 
              by posting the new policy on our website and updating the "Last Updated" date. Continued use of 
              our services constitutes acceptance of the updated policy.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">13. Contact Information</h2>
            <p className="text-gray-700 mb-4">
              If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
            </p>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-2"><strong>Factor of Safety, Health & Environment (FOSHE)</strong></p>
              <p className="text-gray-700 mb-2">Email: privacy@foshe.com</p>
              <p className="text-gray-700 mb-2">Phone: +1 (555) 123-4567</p>
              <p className="text-gray-700 mb-2">Address: 123 Safety Street, Business District, City, State 12345</p>
              <p className="text-gray-700">Response Time: We aim to respond to all privacy inquiries within 30 days.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How long do you keep my training records?</h3>
              <p className="text-gray-700">
                Training records are typically retained for 7-10 years to comply with regulatory requirements 
                and to provide proof of certification when needed for audits or job applications.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Can I request deletion of my account?</h3>
              <p className="text-gray-700">
                Yes, you can request account deletion by contacting our privacy team. Note that we may need 
                to retain certain information for legal compliance or legitimate business purposes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Do you sell my personal information?</h3>
              <p className="text-gray-700">
                No, we do not sell your personal information to third parties. We only share information 
                as described in this privacy policy, primarily with service providers who help us deliver our services.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How can I opt out of marketing emails?</h3>
              <p className="text-gray-700">
                You can unsubscribe from marketing emails by clicking the "unsubscribe" link in any email 
                or by contacting us directly. You will continue to receive important service-related communications.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
