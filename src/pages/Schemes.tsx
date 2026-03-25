import { useState, useEffect } from 'react';
import { FileText, Download, ShieldCheck, Droplet, Users, Home, BookOpen, X, Info } from 'lucide-react';
import { getItems } from '../lib/storage';

export default function Schemes() {
  const [schemes, setSchemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCentralModal, setShowCentralModal] = useState(false);
  const [showStateModal, setShowStateModal] = useState(false);


  useEffect(() => {
    const fetchSchemes = async () => {
      const data = await getItems('schemes');
      setSchemes(data);
      setLoading(false);
    };
    fetchSchemes();
  }, []);

  const hardcodedSchemes = [
    {
      id: 'h1',
      title: "Pradhan Mantri Awas Yojana (PMAY)",
      category: "Central",
      description: "Provides affordable housing for the rural poor with financial assistance for house construction.\n\nBenefits: Financial assistance of ₹1.2 Lakh in plains and ₹1.3 Lakh in hilly areas.\n\nEligibility: Families without a pucca house, SC/ST, and marginalized groups.",
      date: "2024-01-01"
    },
    {
      id: 'h2',
      title: "Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)",
      category: "Central",
      description: "Guarantees 100 days of wage employment in a financial year to every rural household.\n\nBenefits: Guaranteed wage employment and creation of durable community assets.\n\nEligibility: All rural households whose adult members volunteer to do unskilled manual work.",
      date: "2024-01-01"
    },
    {
      id: 'h3',
      title: "Majhi Ladki Bahin Yojana",
      category: "State",
      description: "A state welfare scheme providing financial assistance to women for their empowerment and health.\n\nBenefits: Monthly financial assistance of ₹1,500 directly into the bank accounts of eligible women.\n\nEligibility: Women residents of the state aged between 21 to 65 years with family income below ₹2.5 Lakh.",
      date: "2024-01-01"
    }
  ];

  const displaySchemes = schemes.length > 0 ? schemes : hardcodedSchemes;
  const dbCentralSchemes = displaySchemes.filter(s => s.category === 'Central');
  const dbStateSchemes = displaySchemes.filter(s => s.category === 'State');

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/village-schemes/1920/1080')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-white px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            Government Schemes
          </h2>
          <p className="text-xl md:text-2xl font-medium drop-shadow-md">
            Welfare Programs for Our Village
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#fdfbf7] rounded-2xl shadow-md p-8 flex items-center justify-between border border-[#e8e5d1] hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center gap-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1200px-Emblem_of_India.svg.png" alt="Central" className="h-16 w-auto" referrerPolicy="no-referrer" />
              <h3 className="text-2xl font-bold text-[#1a472a]">Central Schemes</h3>
            </div>
            <button 
              onClick={() => setShowCentralModal(true)}
              className="bg-[#1a472a] text-white px-6 py-2 rounded-full font-medium hover:bg-[#2c5e3b] transition-colors flex items-center gap-2"
            >
              <FileText size={18} /> View Details
            </button>
          </div>
          <div className="bg-[#fdfbf7] rounded-2xl shadow-md p-8 flex items-center justify-between border border-[#e8e5d1] hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center gap-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1200px-Emblem_of_India.svg.png" alt="State" className="h-16 w-auto" referrerPolicy="no-referrer" />
              <h3 className="text-2xl font-bold text-[#e67e22]">State Schemes</h3>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setShowStateModal(true)}
                className="bg-[#e67e22] text-white px-4 py-2 rounded-full font-medium hover:bg-[#d35400] transition-colors flex items-center gap-2"
              >
                <FileText size={18} /> Details
              </button>
              <a 
                href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#e67e22] border border-[#e67e22] px-4 py-2 rounded-full font-medium hover:bg-orange-50 transition-colors flex items-center gap-2"
              >
                <Download size={18} /> PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Our Goal */}
      <section className="container mx-auto px-4 text-center">
        <h3 className="text-3xl font-bold text-[#1a472a] inline-flex items-center gap-4 border-b-2 border-[#f1c40f] pb-2 mb-6">
          <span className="w-8 h-px bg-[#1a472a]"></span>
          Our Goal
          <span className="w-8 h-px bg-[#1a472a]"></span>
        </h3>
        <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
          To ensure effective implementation of various central and state government schemes for the benefit of our villagers.
        </p>
      </section>

      {/* Schemes Grid */}
      <section className="container mx-auto px-4">
        <div className="bg-[#1a472a] text-white py-3 px-6 rounded-t-2xl shadow-md">
          <h3 className="text-2xl font-bold">Available Schemes</h3>
        </div>
        <div className="bg-[#fdfbf7] rounded-b-2xl p-6 shadow-sm border border-[#e8e5d1] border-t-0">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a472a]"></div>
            </div>
          ) : displaySchemes.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <BookOpen size={48} className="mx-auto mb-4 text-gray-300" />
              <p className="text-lg">No schemes available at the moment.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {displaySchemes.map((scheme) => (
                <div key={scheme.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-full bg-green-50 text-green-600">
                      <BookOpen size={32} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-xl font-bold text-gray-800">{scheme.title}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          scheme.category === 'State' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {scheme.category || 'Central'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">Published: {scheme.date}</p>
                      <p className="text-gray-600 whitespace-pre-wrap">{scheme.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <a 
                      href={scheme.fileUrl || "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-[#e67e22] text-white px-4 py-2 rounded-md font-medium hover:bg-[#d35400] transition-colors flex items-center gap-2 text-sm"
                    >
                      <Download size={16} /> Download PDF
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Ask Us for Guidance */}
      <section className="container mx-auto px-4">
        <div className="bg-[#fdfbf7] rounded-2xl p-8 shadow-sm border border-[#e8e5d1] text-center">
          <h3 className="text-3xl font-bold text-[#1a472a] inline-flex items-center gap-4 border-b-2 border-[#f1c40f] pb-2 mb-6">
            <span className="w-8 h-px bg-[#1a472a]"></span>
            Ask Us for Guidance
            <span className="w-8 h-px bg-[#1a472a]"></span>
          </h3>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed mb-6">
            Visit the Gram Panchayat office or contact us for assistance in applying for any government schemes. We are here to help!
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <p className="flex items-center gap-2 font-bold text-gray-800">
              <span className="text-[#1a472a]">Contact:</span> +91 9876543210
            </p>
            <p className="flex items-center gap-2 font-bold text-gray-800">
              <span className="text-[#1a472a]">Email:</span> info@sonaichiwadi.in
            </p>
          </div>
        </div>
      </section>

      {/* Central Schemes Modal */}
      {showCentralModal && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
            <div className="bg-[#1a472a] text-white p-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1200px-Emblem_of_India.svg.png" alt="Emblem" className="h-10 w-auto brightness-0 invert" referrerPolicy="no-referrer" />
                <h3 className="text-2xl font-bold">Central Government Schemes</h3>
              </div>
              <button 
                onClick={() => setShowCentralModal(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X size={28} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {dbCentralSchemes.map((scheme, idx) => (
                <div key={idx} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                  <h4 className="text-xl font-bold text-[#1a472a] mb-2 flex items-center gap-2">
                    <Info size={20} className="text-[#f1c40f]" />
                    {scheme.title}
                  </h4>
                  <p className="text-gray-700 mb-3 leading-relaxed">{scheme.description}</p>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                      <p className="font-bold text-[#1a472a] mb-1">Key Benefits:</p>
                      <p className="text-gray-600">{scheme.benefits || "Refer to scheme document for details."}</p>
                    </div>
                    <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                      <p className="font-bold text-[#e67e22] mb-1">Eligibility:</p>
                      <p className="text-gray-600">{scheme.eligibility || "Refer to scheme document for details."}</p>
                    </div>
                  </div>
                  {scheme.fileUrl && (
                    <div className="mt-4">
                      <a 
                        href={scheme.fileUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#1a472a] font-bold hover:underline"
                      >
                        <Download size={16} /> Download Official Document
                      </a>
                    </div>
                  )}
                </div>
              ))}
              
              <div className="bg-[#fdfbf7] p-4 rounded-xl border border-[#e8e5d1] text-center">
                <p className="text-sm text-gray-600 italic">
                  * These are sample central schemes. For a complete list and application forms, please visit the official government portal or the Gram Panchayat office.
                </p>
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-100 flex justify-end">
              <button 
                onClick={() => setShowCentralModal(false)}
                className="bg-[#1a472a] text-white px-8 py-2 rounded-full font-bold hover:bg-[#2c5e3b] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {/* State Schemes Modal */}
      {showStateModal && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
            <div className="bg-[#e67e22] text-white p-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1200px-Emblem_of_India.svg.png" alt="Emblem" className="h-10 w-auto brightness-0 invert" referrerPolicy="no-referrer" />
                <h3 className="text-2xl font-bold">State Government Schemes</h3>
              </div>
              <button 
                onClick={() => setShowStateModal(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X size={28} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {dbStateSchemes.map((scheme, idx) => (
                <div key={idx} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                  <h4 className="text-xl font-bold text-[#e67e22] mb-2 flex items-center gap-2">
                    <Info size={20} className="text-[#f1c40f]" />
                    {scheme.title}
                  </h4>
                  <p className="text-gray-700 mb-3 leading-relaxed">{scheme.description}</p>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                      <p className="font-bold text-[#e67e22] mb-1">Key Benefits:</p>
                      <p className="text-gray-600">{scheme.benefits || "Refer to scheme document for details."}</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                      <p className="font-bold text-[#1a472a] mb-1">Eligibility:</p>
                      <p className="text-gray-600">{scheme.eligibility || "Refer to scheme document for details."}</p>
                    </div>
                  </div>
                  {scheme.fileUrl && (
                    <div className="mt-4">
                      <a 
                        href={scheme.fileUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#e67e22] font-bold hover:underline"
                      >
                        <Download size={16} /> Download Official Document
                      </a>
                    </div>
                  )}
                </div>
              ))}
              
              <div className="bg-[#fdfbf7] p-4 rounded-xl border border-[#e8e5d1] text-center">
                <p className="text-sm text-gray-600 italic">
                  * These are sample state schemes. For a complete list and application forms, please visit the official state portal or the Gram Panchayat office.
                </p>
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-100 flex justify-end">
              <button 
                onClick={() => setShowStateModal(false)}
                className="bg-[#e67e22] text-white px-8 py-2 rounded-full font-bold hover:bg-[#d35400] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
