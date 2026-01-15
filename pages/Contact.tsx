/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React from 'react';
import { CustomerLayout } from '../components/Layout';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <CustomerLayout>
      {/* Header */}
      <div className="bg-gray-900 py-12 border-b border-gray-800">
         <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our enterprise support team is available 24/7 to assist with your solar systems, inverters, and mobile technology inquiries across Nigeria.
            </p>
         </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* Contact Info */}
          <div className="space-y-8">
             <div className="bg-gray-900 border border-gray-800 p-8 rounded-xl">
                <h3 className="text-xl font-bold mb-6 text-white">Get in Touch</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-600/20 p-3 rounded-lg text-blue-500">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-200">Phone Support</h4>
                      <p className="text-gray-400 text-sm mt-1">+234 800 DOLOR TECH</p>
                      <p className="text-gray-500 text-xs">Mon-Fri 9am-6pm WAT</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-purple-600/20 p-3 rounded-lg text-purple-500">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-200">Email Inquiries</h4>
                      <p className="text-gray-400 text-sm mt-1">support@dolor.ng</p>
                      <p className="text-gray-500 text-xs">24/7 Enterprise Support</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-green-600/20 p-3 rounded-lg text-green-500">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-200">Headquarters</h4>
                      <p className="text-gray-400 text-sm mt-1">
                        123 Adetokunbo Ademola St.<br/>
                        Victoria Island, Lagos, Nigeria
                      </p>
                    </div>
                  </div>
                </div>
             </div>
          </div>

          {/* Formspree Form */}
          <div className="bg-gray-900 border border-gray-800 p-8 rounded-xl">
             <h3 className="text-xl font-bold mb-2 text-white">Send a Message</h3>
             <p className="text-gray-400 text-sm mb-6">We usually respond within 2 hours.</p>

             <form action="https://formspree.io/f/INSERT_YOUR_FORM_ID_HERE" method="POST" className="space-y-4">
                <div>
                   <label htmlFor="name" className="block text-sm font-medium mb-1 text-gray-400">Your Name</label>
                   <input 
                     name="Name" 
                     id="name" 
                     type="text" 
                     required 
                     placeholder="Emeka Okafor"
                     className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors" 
                   />
                </div>
                <div>
                   <label htmlFor="email" className="block text-sm font-medium mb-1 text-gray-400">Your Email</label>
                   <input 
                     name="Email" 
                     id="email" 
                     type="email" 
                     required 
                     placeholder="emeka@business.com"
                     className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors" 
                   />
                </div>
                <div>
                   <label htmlFor="message" className="block text-sm font-medium mb-1 text-gray-400">Message</label>
                   <textarea 
                     name="Message" 
                     id="message" 
                     rows={4} 
                     required 
                     placeholder="How can we help you today?"
                     className="w-full bg-black border border-gray-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors" 
                   ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all mt-2"
                >
                   <Send size={18} /> Send Message
                </button>
             </form>
          </div>

        </div>
      </div>
    </CustomerLayout>
  );
};

export default Contact;