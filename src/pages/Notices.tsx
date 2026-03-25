import { useState, useEffect } from 'react';
import { FileText, Download, Calendar } from 'lucide-react';
import { getItems } from '../lib/storage';

export default function Notices() {
  const [notices, setNotices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      const data = await getItems('notices');
      setNotices(data);
      setLoading(false);
    };
    fetchNotices();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-[#1a472a] mb-4">Village Notices</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Stay updated with the latest announcements, meeting schedules, and important information from the Grampanchayat.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a472a]"></div>
        </div>
      ) : notices.length === 0 ? (
        <div className="text-center py-12 text-gray-500 bg-white rounded-xl shadow-sm border border-gray-100">
          <FileText size={48} className="mx-auto mb-4 text-gray-300" />
          <p className="text-lg">No notices available at the moment.</p>
        </div>
      ) : (
        <div className="grid gap-6 max-w-4xl mx-auto">
          {notices.map((notice) => (
            <div key={notice.id} className="bg-white rounded-xl shadow-md p-6 border-l-4 border-[#1a472a] hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{notice.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <Calendar size={16} />
                    <span>{notice.date}</span>
                  </div>
                  <p className="text-gray-600 whitespace-pre-wrap">{notice.description}</p>
                </div>
                <a 
                  href={notice.fileUrl || "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#fdfbf7] text-[#1a472a] px-4 py-2 rounded-md font-medium border border-[#e8e5d1] hover:bg-[#e8f5e9] transition-colors whitespace-nowrap"
                >
                  <Download size={18} />
                  Download PDF
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
