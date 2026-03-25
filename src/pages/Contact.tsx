import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { getItems } from '../lib/storage';

export default function Contact() {
  const [homepage, setHomepage] = useState<any>(null);

  useEffect(() => {
    const fetchHomepage = async () => {
      const data = await getItems('homepage');
      if (data && data.length > 0) {
        setHomepage(data[0]);
      }
    };
    fetchHomepage();
  }, []);

  const villageName = homepage?.heroTitle || 'Sonaichiwadi';
  const taluka = homepage?.villageTaluka || 'Tuljapur';
  const district = homepage?.villageDistrict || 'Dharashiv';
  const email = homepage?.villageEmail || 'info@sonaichiwadi.in';
  const contact = homepage?.villageContact || '+91 9876543210';

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/village-contact/1920/1080')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-white px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            Contact Us
          </h2>
          <p className="text-xl md:text-2xl font-medium drop-shadow-md">
            Get in touch with Gram Panchayat {villageName}
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#1a472a] text-white rounded-2xl p-8 shadow-lg h-full">
              <h3 className="text-2xl font-bold mb-6 border-b border-[#2c5e3b] pb-4">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#2c5e3b] p-3 rounded-full flex-shrink-0">
                    <MapPin size={24} className="text-[#f1c40f]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Address</h4>
                    <p className="text-gray-300 leading-relaxed">
                      Gram Panchayat Office, {villageName},<br />
                      Taluka {taluka}, District {district},<br />
                      Maharashtra
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#2c5e3b] p-3 rounded-full flex-shrink-0">
                    <Phone size={24} className="text-[#f1c40f]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                    <p className="text-gray-300">{contact}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#2c5e3b] p-3 rounded-full flex-shrink-0">
                    <Mail size={24} className="text-[#f1c40f]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-gray-300">{email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#2c5e3b] p-3 rounded-full flex-shrink-0">
                    <Clock size={24} className="text-[#f1c40f]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Office Hours</h4>
                    <p className="text-gray-300">Monday - Friday: 10:00 AM - 5:00 PM</p>
                    <p className="text-gray-300">Saturday: 10:00 AM - 1:00 PM</p>
                    <p className="text-gray-300">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 h-full">
              <h3 className="text-2xl font-bold text-[#1a472a] mb-6 border-b pb-4">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] outline-none transition-all" placeholder="Enter your full name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] outline-none transition-all" placeholder="Enter your mobile number" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] outline-none transition-all" placeholder="Enter your email address" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] outline-none transition-all" placeholder="What is this regarding?" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] outline-none transition-all min-h-[150px]" placeholder="Type your message here..."></textarea>
                </div>
                <button type="button" className="bg-[#1a472a] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#2c5e3b] transition-colors flex items-center justify-center gap-2 shadow-md w-full sm:w-auto">
                  <Send size={20} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="container mx-auto px-4">
        <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200">
          <div className="aspect-[21/9] bg-gray-200 rounded-xl overflow-hidden relative">
            <img src="https://picsum.photos/seed/map/1200/500" alt="Village Map" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/90 p-4 rounded-xl shadow-lg text-center flex flex-col items-center">
                <MapPin size={40} className="text-red-600 mb-2 animate-bounce" />
                <h4 className="font-bold text-[#1a472a] text-lg">Gram Panchayat {villageName}</h4>
                <p className="text-sm text-gray-600">Taluka {taluka}, District {district}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
