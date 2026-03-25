import { useState, useEffect } from 'react';
import { Image as ImageIcon, Filter } from 'lucide-react';
import { getItems } from '../lib/storage';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [dbImages, setDbImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const filters = ['All', 'Events', 'Infrastructure', 'Culture'];
  
  const hardcodedImages = [
    { id: 'h1', category: 'Events', url: 'https://picsum.photos/seed/event1/800/600', title: 'Gram Sabha Meeting' },
    { id: 'h2', category: 'Infrastructure', url: 'https://picsum.photos/seed/infra1/800/600', title: 'New Water Tank' },
    { id: 'h3', category: 'Culture', url: 'https://picsum.photos/seed/culture1/800/600', title: 'Diwali Celebration' },
    { id: 'h4', category: 'Events', url: 'https://picsum.photos/seed/event2/800/600', title: 'Health Camp' },
    { id: 'h5', category: 'Infrastructure', url: 'https://picsum.photos/seed/infra2/800/600', title: 'Road Construction' },
    { id: 'h6', category: 'Culture', url: 'https://picsum.photos/seed/culture2/800/600', title: 'Temple Festival' },
  ];

  useEffect(() => {
    const fetchGallery = async () => {
      const items = await getItems('gallery');
      setDbImages(items);
      setLoading(false);
    };
    fetchGallery();
  }, []);

  const images = dbImages.length > 0 ? dbImages : hardcodedImages;

  const filteredImages = activeFilter === 'All' 
    ? images 
    : images.filter(img => img.category === activeFilter);

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/village-gallery/1920/1080')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-white px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            Photo Gallery
          </h2>
          <p className="text-xl md:text-2xl font-medium drop-shadow-md">
            Glimpses of Sonaichiwadi
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="container mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[#1a472a] font-bold text-lg">
              <Filter size={20} />
              <span>Filter by Category:</span>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {filters.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeFilter === filter 
                      ? 'bg-[#1a472a] text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div key={image.id} className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white border border-gray-100">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={image.url} 
                  alt={image.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[#f1c40f] text-xs font-bold uppercase tracking-wider mb-1">{image.category}</span>
                <h3 className="text-white text-xl font-bold">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
