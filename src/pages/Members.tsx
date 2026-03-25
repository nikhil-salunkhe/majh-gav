import { useState, useEffect } from 'react';
import { Users, BookOpen, Heart, Phone, Mail, CheckCircle } from 'lucide-react';
import { getItems } from '../lib/storage';

export default function Members() {
  const [dbMembers, setDbMembers] = useState<any[]>([]);

  useEffect(() => {
    const fetchMembers = async () => {
      const fetchedMembers = await getItems('members');
      setDbMembers(fetchedMembers);
    };
    fetchMembers();
  }, []);

  const hardcodedLeaders = [
    { name: 'Sachin Mane', role: 'Sarpanch', phone: '+91 9876543210', email: 'sachin@example.com', image: 'https://picsum.photos/seed/sachin/200/200' },
    { name: 'Pratik Yadav', role: 'Deputy Sarpanch', phone: '+91 9876543220', email: 'pratik@example.com', image: 'https://picsum.photos/seed/pratik/200/200' },
    { name: 'Sunita Deshmukh', role: 'Gram Sevak', phone: '+91 9876543230', email: 'sunita@example.com', image: 'https://picsum.photos/seed/sunita/200/200' },
    { name: 'Arun Jadhav', role: 'Upa-Sarpanch', phone: '+91 9876543240', email: 'arun@example.com', image: 'https://picsum.photos/seed/arun/200/200' },
    { name: 'Laxmi Pawar', role: 'Panch Member (Women)', phone: '+91 9876543240', email: 'laxmi@example.com', image: 'https://picsum.photos/seed/laxmi/200/200' },
    { name: 'Vijay Patil', role: 'Panch Member', phone: '+91 9876543210', email: 'vijay@example.com', image: 'https://picsum.photos/seed/vijay/200/200' },
  ];

  const leaders = dbMembers.length > 0 
    ? dbMembers.map(m => ({
        name: m.name,
        role: m.role,
        phone: m.contact || 'N/A',
        email: m.email || 'N/A',
        image: m.photoUrl || `https://picsum.photos/seed/${m.name}/200/200`
      }))
    : hardcodedLeaders;

  const responsibilities = [
    'Driving village development through clean, green, and digital initiatives.',
    'Representing the villagers\' voices & concerns.',
    'Ensuring implementation of government schemes.',
    'Maintaining transparency and good governance.',
  ];

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/village-members/1920/1080')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-white px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            Village Members
          </h2>
          <p className="text-xl md:text-2xl font-medium drop-shadow-md">
            Dedicated Leaders of Our Village
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="container mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-[#fdfbf7] rounded-full shadow-md py-4 px-8 flex flex-wrap justify-center md:justify-around items-center gap-6 border border-[#e8e5d1]">
          <div className="flex items-center gap-3">
            <Users size={24} className="text-[#1a472a]" />
            <span className="text-xl font-bold text-gray-800">{5200 + dbMembers.length}+ Population</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-gray-300"></div>
          <div className="flex items-center gap-3">
            <BookOpen size={24} className="text-[#1a472a]" />
            <span className="text-xl font-bold text-gray-800">3 Schools</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-gray-300"></div>
          <div className="flex items-center gap-3">
            <Heart size={24} className="text-[#1a472a]" />
            <span className="text-xl font-bold text-gray-800">1 Health Center</span>
          </div>
        </div>
      </section>

      {/* Key Leaders */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-[#1a472a] inline-flex items-center gap-4 border-b-2 border-[#f1c40f] pb-2">
            <span className="w-8 h-px bg-[#1a472a]"></span>
            Key Leaders
            <span className="w-8 h-px bg-[#1a472a]"></span>
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {leaders.map((leader) => (
            <div key={leader.name} className="bg-[#fdfbf7] rounded-2xl p-6 shadow-sm border border-[#e8e5d1] flex flex-col sm:flex-row items-center sm:items-start gap-6 hover:shadow-md transition-shadow">
              <img
                src={leader.image}
                alt={leader.name}
                className="w-32 h-32 rounded-xl object-cover shadow-sm border-2 border-white"
                referrerPolicy="no-referrer"
              />
              <div className="flex-grow text-center sm:text-left">
                <h4 className="text-2xl font-bold text-[#1a472a] mb-1">{leader.name}</h4>
                <p className="text-gray-600 font-medium mb-4">{leader.role}</p>
                <div className="space-y-2">
                  <p className="flex items-center justify-center sm:justify-start gap-2 text-gray-700">
                    <Phone size={16} className="text-[#1a472a]" />
                    {leader.phone}
                  </p>
                  <p className="flex items-center justify-center sm:justify-start gap-2 text-gray-700">
                    <Mail size={16} className="text-[#1a472a]" />
                    {leader.email}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Responsibilities */}
      <section className="container mx-auto px-4">
        <div className="bg-[#fdfbf7] rounded-2xl p-8 shadow-sm border border-[#e8e5d1]">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-[#1a472a] inline-flex items-center gap-4 border-b-2 border-[#f1c40f] pb-2">
              <span className="w-8 h-px bg-[#1a472a]"></span>
              Our Responsibilities
              <span className="w-8 h-px bg-[#1a472a]"></span>
            </h3>
          </div>
          <ul className="space-y-4 max-w-3xl mx-auto">
            {responsibilities.map((resp, index) => (
              <li key={index} className="flex items-start gap-4 text-lg text-gray-700 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <CheckCircle className="text-[#1a472a] flex-shrink-0 mt-1" size={24} />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
