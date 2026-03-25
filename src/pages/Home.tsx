import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, MapPin, Users, BookOpen, Droplet, Navigation, AlertCircle, FileText, Image as ImageIcon, Info } from 'lucide-react';
import { getItems } from '../lib/storage';

export default function Home() {
  const [latestNotices, setLatestNotices] = useState<any[]>([]);
  const [homepage, setHomepage] = useState<any>(null);
  const [counts, setCounts] = useState({
    population: 5200,
    schools: 3,
    waterTanks: 6,
    roads: 15
  });

  useEffect(() => {
    const fetchData = async () => {
      const notices = await getItems('notices');
      setLatestNotices(notices.slice(0, 3));
      
      // We could fetch other counts if they were in the DB, but for now 
      // let's at least make the population more dynamic if we had a members table
      const members = await getItems('members');
      if (members.length > 0) {
        setCounts(prev => ({ ...prev, population: 5200 + members.length }));
      }

      const fetchedHomepage = await getItems('homepage');
      if (fetchedHomepage && fetchedHomepage.length > 0) {
        setHomepage(fetchedHomepage[0]);
      }
    };
    fetchData();
  }, []);

  const quickLinks = [
    { name: 'Village Info', icon: Info, path: '/about', color: 'text-blue-600' },
    { name: 'Our Members', icon: Users, path: '/members', color: 'text-green-600' },
    { name: 'Govt. Schemes', icon: BookOpen, path: '/schemes', color: 'text-orange-600' },
    { name: 'File Complaint', icon: AlertCircle, path: '/complaint', color: 'text-red-600' },
    { name: 'Notices', icon: FileText, path: '/notices', color: 'text-yellow-600' },
    { name: 'Photo Gallery', icon: ImageIcon, path: '/gallery', color: 'text-purple-600' },
  ];

  const stats = [
    { label: 'Population', value: homepage?.statsPopulation || `${counts.population}+`, icon: Users, color: 'text-teal-600' },
    { label: 'Area', value: homepage?.statsArea ? `${homepage.statsArea} sq km` : '12 sq km', icon: MapPin, color: 'text-blue-600' },
    { label: 'Households', value: homepage?.statsHouseholds || '850+', icon: Droplet, color: 'text-blue-400' },
    { label: 'Wards', value: homepage?.statsWards || '7', icon: Navigation, color: 'text-gray-600' },
  ];

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${homepage?.heroImageUrl || 'https://picsum.photos/seed/village-landscape/1920/1080'})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-white px-4 max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-medium mb-2 drop-shadow-md text-[#f1c40f]">
            {homepage?.heroSubtitle || 'Welcome to Our Digital Village'}
          </h2>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 drop-shadow-lg uppercase tracking-wider">
            {homepage?.heroTitle || 'Sonaichiwadi Grampanchayat'}
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/schemes"
              className="bg-[#1a472a] hover:bg-[#2c5e3b] text-white px-8 py-3 rounded-md font-bold transition-colors shadow-lg border border-[#3d7a4f] text-lg"
            >
              View Schemes
            </Link>
            <Link
              to="/complaint"
              className="bg-[#e67e22] hover:bg-[#d35400] text-white px-8 py-3 rounded-md font-bold transition-colors shadow-lg border border-[#e67e22] text-lg"
            >
              Register Complaint
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                to={link.path}
                className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center gap-3 hover:shadow-xl transition-shadow border-b-4 border-transparent hover:border-[#1a472a] group"
              >
                <div className={`p-4 rounded-full bg-gray-50 group-hover:bg-gray-100 transition-colors ${link.color}`}>
                  <Icon size={32} />
                </div>
                <span className="font-semibold text-gray-800 text-center">{link.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Video & Sarpanch Message */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Video Section */}
          <div className="bg-[#fdfbf7] rounded-2xl p-6 shadow-sm border border-[#e8e5d1]">
            <h3 className="text-2xl font-bold text-[#1a472a] mb-6 text-center border-b pb-4">
              Watch Our Village Video
            </h3>
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-md group cursor-pointer">
              <img
                src="https://picsum.photos/seed/village-video/800/450"
                alt="Village Video Thumbnail"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                  <Play size={32} className="ml-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Sarpanch Message */}
          <div className="bg-[#fdfbf7] rounded-2xl p-6 shadow-sm border border-[#e8e5d1]">
            <h3 className="text-2xl font-bold text-[#1a472a] mb-6 text-center border-b pb-4">
              Sarpanch's Message
            </h3>
            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
              <div className="w-48 flex-shrink-0">
                <img
                  src={homepage?.sarpanchImageUrl || "https://picsum.photos/seed/sarpanch/400/400"}
                  alt="Sarpanch"
                  className="w-full aspect-square object-cover rounded-xl shadow-md border-4 border-white"
                  referrerPolicy="no-referrer"
                />
                <div className="bg-[#1a472a] text-white text-center py-2 mt-[-10px] relative z-10 rounded-b-xl shadow-md">
                  <p className="font-bold">{homepage?.sarpanchName || 'Sachin Mane'}</p>
                  <p className="text-sm text-[#f1c40f]">Sarpanch</p>
                </div>
              </div>
              <div className="flex-grow">
                <h4 className="text-xl font-bold text-gray-800 mb-3">
                  Working Together for a Progressive Village!
                </h4>
                <p className="text-gray-600 italic leading-relaxed">
                  "{homepage?.sarpanchMessage || "Let's build a better future for our village. Our goal is to ensure transparency, development, and prosperity for every citizen of Sonaichiwadi. Together we can achieve greatness."}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Temple */}
      <section className="container mx-auto px-4 text-center">
        <p className="text-lg font-bold text-gray-800 mb-4">Visit the sacred Tulja Bhavani Temple of Tuljapur</p>
        <button className="bg-[#8b0000] text-white px-8 py-3 rounded-md font-bold hover:bg-[#660000] transition-colors shadow-md">
          Visit Temple
        </button>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4">
        <div className="bg-[#fdfbf7] rounded-2xl p-8 shadow-sm border border-[#e8e5d1]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <Icon size={40} className={`${stat.color} mb-3`} />
                  <p className="text-gray-500 font-medium mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-[#1a472a]">{stat.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Notices & Infrastructure */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Latest Notices */}
          <div>
            <h3 className="text-2xl font-bold text-[#1a472a] mb-6 flex items-center gap-2">
              <span className="w-3 h-3 bg-[#1a472a] rounded-sm inline-block"></span>
              Latest Notices
            </h3>
            <ul className="space-y-4 mb-6">
              {latestNotices.length === 0 ? (
                <li className="text-gray-500">No recent notices.</li>
              ) : latestNotices.map((notice) => (
                <li key={notice.id} className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm border-l-4 border-[#1a472a]">
                  <span className="w-2 h-2 bg-[#1a472a] rounded-full mt-2 flex-shrink-0"></span>
                  <div className="flex flex-col">
                    <span className="text-gray-700 font-medium">{notice.title}</span>
                    <span className="text-xs text-gray-500">{notice.date}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/notices" className="inline-block bg-[#1a472a] text-white px-6 py-2 rounded-full font-medium hover:bg-[#2c5e3b] transition-colors">
              View All &gt;
            </Link>
          </div>

          {/* Village Infrastructure */}
          <div>
            <h3 className="text-2xl font-bold text-[#1a472a] mb-6 flex items-center gap-2">
              <span className="w-3 h-3 bg-[#1a472a] rounded-sm inline-block"></span>
              Village Infrastructure
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <img src="https://picsum.photos/seed/infra1/400/300" alt="Infra 1" className="w-full h-32 object-cover rounded-lg shadow-sm" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/infra2/400/300" alt="Infra 2" className="w-full h-32 object-cover rounded-lg shadow-sm" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/infra3/400/300" alt="Infra 3" className="w-full h-32 object-cover rounded-lg shadow-sm" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/infra4/400/300" alt="Infra 4" className="w-full h-32 object-cover rounded-lg shadow-sm" referrerPolicy="no-referrer" />
            </div>
            <Link to="/infrastructure" className="inline-block bg-[#1a472a] text-white px-6 py-2 rounded-full font-medium hover:bg-[#2c5e3b] transition-colors">
              View More &gt;
            </Link>
          </div>
        </div>
      </section>

      {/* Find Our Village (Map) */}
      <section className="container mx-auto px-4">
        <h3 className="text-2xl font-bold text-[#1a472a] mb-6 text-center border-b pb-4">
          Find Our Village
        </h3>
        <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200">
          <div className="aspect-[21/9] bg-gray-200 rounded-xl overflow-hidden relative">
            {/* Placeholder for Map */}
            <img src="https://picsum.photos/seed/map/1200/500" alt="Map" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/90 p-4 rounded-xl shadow-lg text-center flex flex-col items-center">
                <MapPin size={40} className="text-red-600 mb-2 animate-bounce" />
                <h4 className="font-bold text-[#1a472a] text-lg">Gram Panchayat {homepage?.heroTitle || 'Sonaichiwadi'}</h4>
                <p className="text-sm text-gray-600">Taluka {homepage?.villageTaluka || 'Tuljapur'}, District {homepage?.villageDistrict || 'Dharashiv'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="container mx-auto px-4">
        <h3 className="text-2xl font-bold text-[#1a472a] mb-6 flex items-center gap-2">
          <span className="w-3 h-3 bg-[#1a472a] rounded-sm inline-block"></span>
          Emergency Contacts
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="font-bold text-gray-800">Ambulance 108</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="font-bold text-gray-800">Police 100</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="font-bold text-gray-800">Fire Brigade 101</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
