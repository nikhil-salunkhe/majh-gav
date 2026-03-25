import React, { useState, useEffect } from 'react';
import { User, Phone, Mail, MapPin, FileText, Upload, CheckCircle, RefreshCw, Search, Clock, AlertCircle } from 'lucide-react';
import { addItem, getItems } from '../lib/storage';

export default function Complaint() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    village: '',
    address: '',
    type: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [trackId, setTrackId] = useState('');
  const [trackedComplaint, setTrackedComplaint] = useState<any>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [recentComplaints, setRecentComplaints] = useState<any[]>([]);

  useEffect(() => {
    loadRecentComplaints();
  }, []);

  const loadRecentComplaints = async () => {
    try {
      const all = await getItems('complaints');
      // Show last 5 complaints
      setRecentComplaints(all.slice(-5).reverse());
    } catch (error) {
      console.error("Error loading complaints:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.mobile || !formData.type || !formData.description) {
      alert('Please fill in all required fields.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      const result = await addItem('complaints', {
        ...formData,
        status: 'Pending'
      });
      setSubmittedId(result.id);
      alert(`Complaint registered successfully! Your Complaint ID is: ${result.id}`);
      setFormData({
        name: '',
        mobile: '',
        email: '',
        village: '',
        address: '',
        type: '',
        description: ''
      });
      loadRecentComplaints();
    } catch (error) {
      console.error("Error registering complaint:", error);
      alert('Failed to register complaint.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTrack = async () => {
    if (!trackId) return;
    setIsTracking(true);
    try {
      const all = await getItems('complaints');
      const found = all.find((c: any) => c.id === trackId);
      if (found) {
        setTrackedComplaint(found);
      } else {
        alert('Complaint ID not found.');
        setTrackedComplaint(null);
      }
    } catch (error) {
      console.error("Error tracking complaint:", error);
    } finally {
      setIsTracking(false);
    }
  };

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/village-complaint/1920/1080')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-white px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            Register Your Complaint
          </h2>
          <p className="text-xl md:text-2xl font-medium drop-shadow-md">
            We are here to solve your problems
          </p>
        </div>
      </section>

      {/* Complaint Form */}
      <section className="container mx-auto px-4 -mt-16 relative z-20 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {submittedId && (
            <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-600" size={24} />
                <div>
                  <p className="font-bold">Complaint Submitted Successfully!</p>
                  <p className="text-sm">Your Complaint ID: <span className="font-mono font-bold">{submittedId}</span></p>
                </div>
              </div>
              <button 
                onClick={() => setSubmittedId(null)}
                className="text-green-600 hover:text-green-800 text-sm font-bold"
              >
                Dismiss
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div>
              <h3 className="text-xl font-bold text-[#1a472a] mb-4 border-b pb-2">Personal Information</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <div className="relative">
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] focus:border-transparent outline-none transition-all" placeholder="Enter your full name" />
                    <User className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  </div>
                </div>
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                  <div className="relative">
                    <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} required className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] focus:border-transparent outline-none transition-all" placeholder="Enter mobile number" />
                    <Phone className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  </div>
                </div>
                <div className="relative md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email ID</label>
                  <div className="relative">
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] focus:border-transparent outline-none transition-all" placeholder="Enter email address" />
                    <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  </div>
                </div>
              </div>
            </div>

            {/* Address Section */}
            <div>
              <h3 className="text-xl font-bold text-[#1a472a] mb-4 border-b pb-2">Address Section</h3>
              <div className="space-y-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Village / Area</label>
                  <div className="relative">
                    <input type="text" name="village" value={formData.village} onChange={handleChange} className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] focus:border-transparent outline-none transition-all" placeholder="Enter village or area" />
                    <MapPin className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  </div>
                </div>
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Address</label>
                  <textarea name="address" value={formData.address} onChange={handleChange} className="w-full p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] focus:border-transparent outline-none transition-all min-h-[100px]" placeholder="Enter complete address"></textarea>
                </div>
              </div>
            </div>

            {/* Complaint Details */}
            <div>
              <h3 className="text-xl font-bold text-[#1a472a] mb-4 border-b pb-2">Complaint Details</h3>
              <div className="space-y-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Complaint Type</label>
                  <div className="flex flex-wrap gap-2">
                    {['Water', 'Road', 'Electricity', 'Sanitation', 'Other'].map((type) => (
                      <label key={type} className="cursor-pointer">
                        <input type="radio" name="type" value={type} checked={formData.type === type} onChange={handleChange} className="peer sr-only" />
                        <div className="px-4 py-2 rounded-full border border-gray-300 text-gray-600 peer-checked:bg-[#e8f5e9] peer-checked:border-[#1a472a] peer-checked:text-[#1a472a] hover:bg-gray-50 transition-colors">
                          {type}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Complaint Description</label>
                  <textarea name="description" value={formData.description} onChange={handleChange} required className="w-full p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1a472a] focus:border-transparent outline-none transition-all min-h-[150px]" placeholder="Describe your issue in detail..."></textarea>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button type="submit" disabled={isSubmitting} className="flex-1 bg-[#1a472a] text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-[#2c5e3b] transition-colors flex items-center justify-center gap-2 shadow-lg disabled:opacity-50">
                <CheckCircle size={24} /> {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
              </button>
              <button type="button" onClick={() => setFormData({name: '', mobile: '', email: '', village: '', address: '', type: '', description: ''})} className="sm:w-1/3 bg-[#e67e22] text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-[#d35400] transition-colors flex items-center justify-center gap-2 shadow-lg">
                <RefreshCw size={24} /> Reset
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Track Complaint */}
      <section className="container mx-auto px-4 max-w-4xl">
        <div className="bg-[#e8f5e9] rounded-2xl p-8 shadow-sm border border-[#c8e6c9]">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-[#1a472a] mb-2 flex items-center justify-center gap-2">
              <Search size={24} /> Track Complaint
            </h3>
            <p className="text-gray-600">Enter your Complaint ID to check the status.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto mb-8">
            <input 
              type="text" 
              value={trackId}
              onChange={(e) => setTrackId(e.target.value)}
              className="flex-1 px-6 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1a472a] focus:border-transparent outline-none transition-all" 
              placeholder="Enter Complaint ID (e.g. 1711234567890)" 
            />
            <button 
              onClick={handleTrack}
              disabled={isTracking}
              className="bg-[#1a472a] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#2c5e3b] transition-colors shadow-md whitespace-nowrap disabled:opacity-50"
            >
              {isTracking ? 'Searching...' : 'Track Status'}
            </button>
          </div>

          {trackedComplaint && (
            <div className="bg-white p-6 rounded-xl border border-[#c8e6c9] shadow-sm max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-lg text-[#1a472a]">{trackedComplaint.type} Complaint</h4>
                  <p className="text-sm text-gray-500">ID: {trackedComplaint.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  trackedComplaint.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                  trackedComplaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {trackedComplaint.status || 'Pending'}
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-sm">
                  <User size={16} className="text-gray-400 mt-0.5" />
                  <span className="text-gray-700"><strong>Name:</strong> {trackedComplaint.name}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Clock size={16} className="text-gray-400 mt-0.5" />
                  <span className="text-gray-700"><strong>Submitted:</strong> {new Date(parseInt(trackedComplaint.id)).toLocaleDateString()}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <FileText size={16} className="text-gray-400 mt-0.5" />
                  <span className="text-gray-700"><strong>Description:</strong> {trackedComplaint.description}</span>
                </div>
              </div>
            </div>
          )}
          
          <p className="text-sm text-gray-500 mt-4 text-center">Your complaint will be resolved within 3-5 working days.</p>
        </div>
      </section>

      {/* Recent Complaints List */}
      <section className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-2xl font-bold text-[#1a472a] mb-6 flex items-center gap-2">
            <AlertCircle size={24} /> Recent Complaints Status
          </h3>
          <div className="space-y-4">
            {recentComplaints.length === 0 ? (
              <p className="text-center text-gray-500 py-4">No recent complaints found.</p>
            ) : recentComplaints.map((complaint) => (
              <div key={complaint.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    complaint.status === 'Resolved' ? 'bg-green-100 text-green-600' :
                    complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-600' :
                    'bg-orange-100 text-orange-600'
                  }`}>
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{complaint.type}</h4>
                    <p className="text-xs text-gray-500">By {complaint.name} • {new Date(parseInt(complaint.id)).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  complaint.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                  complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {complaint.status || 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
