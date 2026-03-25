import { useState, useEffect } from 'react';
import { Users, BookOpen, Map } from 'lucide-react';
import { getItems } from '../lib/storage';

export default function About() {
  const [population, setPopulation] = useState(5200);
  const [homepage, setHomepage] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const members = await getItems('members');
      setPopulation(5200 + members.length);

      const hpData = await getItems('homepage');
      if (hpData && hpData.length > 0) {
        setHomepage(hpData[0]);
      }
    };
    fetchData();
  }, []);

  const villageName = homepage?.heroTitle || 'Sonaichiwadi';
  const taluka = homepage?.villageTaluka || 'Tuljapur';
  const district = homepage?.villageDistrict || 'Dharashiv';

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/village-about/1920/1080')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-white px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            About Our Village
          </h2>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#fdfbf7] rounded-xl shadow-md p-6 flex items-center justify-center gap-4 border border-[#e8e5d1] hover:shadow-lg transition-shadow">
            <Users size={32} className="text-[#1a472a]" />
            <span className="text-xl font-bold text-gray-800">{homepage?.statsPopulation || `${population}+`} Population</span>
          </div>
          <div className="bg-[#fdfbf7] rounded-xl shadow-md p-6 flex items-center justify-center gap-4 border border-[#e8e5d1] hover:shadow-lg transition-shadow">
            <BookOpen size={32} className="text-[#1a472a]" />
            <span className="text-xl font-bold text-gray-800">History</span>
          </div>
          <div className="bg-[#fdfbf7] rounded-xl shadow-md p-6 flex items-center justify-center gap-4 border border-[#e8e5d1] hover:shadow-lg transition-shadow">
            <Map size={32} className="text-[#1a472a]" />
            <span className="text-xl font-bold text-gray-800">Geographic Info</span>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-[#1a472a] mb-6 border-b-2 border-[#f1c40f] pb-2 inline-block">
              History
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              {villageName} was founded as a serene, green village with a meaning "golden town" in Marathi. Despite advancements, it still retains its simplicity and community spirit. It is known for its sacred Tulja Bhavani temple.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              The village has a rich cultural heritage dating back several centuries, with traditions that are still celebrated today with great enthusiasm by all residents.
            </p>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl border-4 border-white">
            <img
              src="https://picsum.photos/seed/village-history/800/450"
              alt="Village History"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center text-gray-800 shadow-lg cursor-pointer hover:bg-white transition-colors">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-gray-800 border-b-8 border-b-transparent ml-1"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demographics Section */}
      <section className="container mx-auto px-4">
        <div className="bg-[#fdfbf7] rounded-2xl p-8 shadow-sm border border-[#e8e5d1]">
          <h3 className="text-3xl font-bold text-[#1a472a] mb-6 border-b-2 border-[#f1c40f] pb-2 inline-block">
            Demographics
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed max-w-3xl">
            {villageName} has a population of over {homepage?.statsPopulation || population} people, primarily from the Marathi-speaking community. The village boasts a high literacy rate and a strong sense of community, with active participation in local governance and cultural events.
          </p>
        </div>
      </section>

      {/* Geography Section */}
      <section className="container mx-auto px-4">
        <h3 className="text-3xl font-bold text-[#1a472a] mb-8 border-b-2 border-[#f1c40f] pb-2 inline-block">
          Geography
        </h3>
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
            <img
              src="https://picsum.photos/seed/school/600/400"
              alt="Pratre School"
              className="w-full h-64 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-6">
              <h4 className="text-xl font-bold text-[#1a472a] mb-2 flex items-center gap-2">
                <BookOpen size={20} className="text-[#f1c40f]" />
                Pratre School
              </h4>
              <p className="text-gray-600">
                {villageName} lies in the scenic valley, surrounded by lush green hills and agricultural fields.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
            <img
              src="https://picsum.photos/seed/fields/600/400"
              alt="Primaranai Village"
              className="w-full h-64 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-6">
              <h4 className="text-xl font-bold text-[#1a472a] mb-2 flex items-center gap-2">
                <Map size={20} className="text-[#f1c40f]" />
                Primaranai Village
              </h4>
              <p className="text-gray-600">
                {villageName} is surrounded by scenic village hills and over 200 hectares of agricultural fields.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#fdfbf7] rounded-xl p-6 shadow-sm border border-[#e8e5d1]">
          <p className="text-gray-700 text-lg leading-relaxed">
            {villageName} lies in Taluka {taluka} of {district} district, surrounded by scenic hills and agricultural fields. The fertile soil and favorable climate make it an ideal location for farming, which is the primary occupation of the villagers.
          </p>
        </div>
      </section>
    </div>
  );
}
