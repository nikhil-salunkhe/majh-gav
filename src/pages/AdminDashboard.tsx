import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, FileText, BookOpen, Users, Image as ImageIcon, AlertCircle, Upload, Settings, Plus, Search, Download, PieChart, CheckCircle, Camera, ChevronRight, LogOut, Menu, X, Trash2, Edit } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getItems, addItem, deleteItem, updateItem } from '../lib/storage';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, isAuthReady } = useAuth();
  const navigate = useNavigate();

  const [notices, setNotices] = useState<any[]>([]);
  const [schemes, setSchemes] = useState<any[]>([]);
  const [complaints, setComplaints] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  
  // Notice form state
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeDesc, setNoticeDesc] = useState('');
  const [noticeFileUrl, setNoticeFileUrl] = useState('');
  const [isSubmittingNotice, setIsSubmittingNotice] = useState(false);
  const [editingNotice, setEditingNotice] = useState<any>(null);

  // Scheme form state
  const [schemeTitle, setSchemeTitle] = useState('');
  const [schemeDesc, setSchemeDesc] = useState('');
  const [schemeCategory, setSchemeCategory] = useState('Central');
  const [schemeBenefits, setSchemeBenefits] = useState('');
  const [schemeEligibility, setSchemeEligibility] = useState('');
  const [schemeFileUrl, setSchemeFileUrl] = useState('');
  const [isSubmittingScheme, setIsSubmittingScheme] = useState(false);
  const [editingScheme, setEditingScheme] = useState<any>(null);

  // Member form state
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState('');
  const [memberContact, setMemberContact] = useState('');
  const [memberPhotoUrl, setMemberPhotoUrl] = useState('');
  const [isSubmittingMember, setIsSubmittingMember] = useState(false);
  const [editingMember, setEditingMember] = useState<any>(null);

  // Gallery form state
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryCategory, setGalleryCategory] = useState('Events');
  const [galleryUrl, setGalleryUrl] = useState('');
  const [isSubmittingGallery, setIsSubmittingGallery] = useState(false);
  const [editingGallery, setEditingGallery] = useState<any>(null);
  const [galleryItems, setGalleryItems] = useState<any[]>([]);

  // Homepage form state
  const [heroTitle, setHeroTitle] = useState('');
  const [heroSubtitle, setHeroSubtitle] = useState('');
  const [heroImageUrl, setHeroImageUrl] = useState('');
  const [statsPopulation, setStatsPopulation] = useState('');
  const [statsArea, setStatsArea] = useState('');
  const [statsHouseholds, setStatsHouseholds] = useState('');
  const [statsWards, setStatsWards] = useState('');
  const [sarpanchName, setSarpanchName] = useState('');
  const [sarpanchMessage, setSarpanchMessage] = useState('');
  const [sarpanchImageUrl, setSarpanchImageUrl] = useState('');
  const [villageTaluka, setVillageTaluka] = useState('');
  const [villageDistrict, setVillageDistrict] = useState('');
  const [villageEmail, setVillageEmail] = useState('');
  const [villageContact, setVillageContact] = useState('');
  const [isSubmittingHomepage, setIsSubmittingHomepage] = useState(false);

  const loadData = async () => {
    const fetchedNotices = await getItems('notices');
    const fetchedSchemes = await getItems('schemes');
    const fetchedComplaints = await getItems('complaints');
    const fetchedMembers = await getItems('members');
    const fetchedGallery = await getItems('gallery');
    const fetchedHomepage = await getItems('homepage');
    
    setNotices(fetchedNotices);
    setSchemes(fetchedSchemes);
    setComplaints(fetchedComplaints);
    setMembers(fetchedMembers);
    setGalleryItems(fetchedGallery);

    if (fetchedHomepage && fetchedHomepage.length > 0) {
      const hp = fetchedHomepage[0];
      setHeroTitle(hp.heroTitle || '');
      setHeroSubtitle(hp.heroSubtitle || '');
      setHeroImageUrl(hp.heroImageUrl || '');
      setStatsPopulation(hp.statsPopulation || '');
      setStatsArea(hp.statsArea || '');
      setStatsHouseholds(hp.statsHouseholds || '');
      setStatsWards(hp.statsWards || '');
      setSarpanchName(hp.sarpanchName || '');
      setSarpanchMessage(hp.sarpanchMessage || '');
      setSarpanchImageUrl(hp.sarpanchImageUrl || '');
      setVillageTaluka(hp.villageTaluka || '');
      setVillageDistrict(hp.villageDistrict || '');
      setVillageEmail(hp.villageEmail || '');
      setVillageContact(hp.villageContact || '');
    }
  };

  useEffect(() => {
    if (!isAuthReady || !user || user.role !== 'admin') return;
    loadData();
  }, [isAuthReady, user]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAddNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle || !noticeDesc) return;
    setIsSubmittingNotice(true);
    try {
      const noticeData = {
        title: noticeTitle,
        description: noticeDesc,
        date: editingNotice ? editingNotice.date : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        fileUrl: noticeFileUrl || null
      };

      if (editingNotice) {
        await updateItem('notices', editingNotice.id, noticeData);
        setEditingNotice(null);
      } else {
        await addItem('notices', noticeData);
      }

      setNoticeTitle('');
      setNoticeDesc('');
      setNoticeFileUrl('');
      await loadData();
      alert(editingNotice ? 'Notice updated successfully!' : 'Notice published successfully!');
    } catch (error) {
      console.error("Error saving notice:", error);
      alert('Failed to save notice.');
    } finally {
      setIsSubmittingNotice(false);
    }
  };

  const handleEditNotice = (notice: any) => {
    setEditingNotice(notice);
    setNoticeTitle(notice.title);
    setNoticeDesc(notice.description);
    setNoticeFileUrl(notice.fileUrl || '');
    setActiveTab('Manage Notices');
  };

  const handleAddScheme = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schemeTitle || !schemeDesc) return;
    setIsSubmittingScheme(true);
    try {
      const schemeData = {
        title: schemeTitle,
        description: schemeDesc,
        category: schemeCategory,
        benefits: schemeBenefits,
        eligibility: schemeEligibility,
        date: editingScheme ? editingScheme.date : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        fileUrl: schemeFileUrl || null
      };

      if (editingScheme) {
        await updateItem('schemes', editingScheme.id, schemeData);
        setEditingScheme(null);
      } else {
        await addItem('schemes', schemeData);
      }

      setSchemeTitle('');
      setSchemeDesc('');
      setSchemeCategory('Central');
      setSchemeBenefits('');
      setSchemeEligibility('');
      setSchemeFileUrl('');
      await loadData();
      alert(editingScheme ? 'Scheme updated successfully!' : 'Scheme published successfully!');
    } catch (error) {
      console.error("Error saving scheme:", error);
      alert('Failed to save scheme.');
    } finally {
      setIsSubmittingScheme(false);
    }
  };

  const handleEditScheme = (scheme: any) => {
    setEditingScheme(scheme);
    setSchemeTitle(scheme.title);
    setSchemeDesc(scheme.description);
    setSchemeCategory(scheme.category || 'Central');
    setSchemeBenefits(scheme.benefits || '');
    setSchemeEligibility(scheme.eligibility || '');
    setSchemeFileUrl(scheme.fileUrl || '');
    setActiveTab('Manage Schemes');
  };

  const handleDeleteNotice = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this notice?')) {
      try {
        await deleteItem('notices', id);
        await loadData();
      } catch (error) {
        console.error("Error deleting notice:", error);
      }
    }
  };

  const handleDeleteScheme = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this scheme?')) {
      try {
        await deleteItem('schemes', id);
        await loadData();
      } catch (error) {
        console.error("Error deleting scheme:", error);
      }
    }
  };

  const handleUpdateComplaintStatus = async (id: string, complaint: any, newStatus: string) => {
    try {
      await updateItem('complaints', id, { ...complaint, status: newStatus });
      await loadData();
    } catch (error) {
      console.error("Error updating complaint status:", error);
      alert('Failed to update complaint status.');
    }
  };

  const handleDeleteComplaint = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this complaint?')) {
      try {
        await deleteItem('complaints', id);
        await loadData();
      } catch (error) {
        console.error("Error deleting complaint:", error);
        alert('Failed to delete complaint.');
      }
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName || !memberRole) return;
    setIsSubmittingMember(true);
    try {
      const memberData = {
        name: memberName,
        role: memberRole,
        contact: memberContact,
        photoUrl: memberPhotoUrl || null
      };

      if (editingMember) {
        await updateItem('members', editingMember.id, memberData);
        setEditingMember(null);
      } else {
        await addItem('members', memberData);
      }

      setMemberName('');
      setMemberRole('');
      setMemberContact('');
      setMemberPhotoUrl('');
      await loadData();
      alert(editingMember ? 'Member updated successfully!' : 'Member added successfully!');
    } catch (error) {
      console.error("Error saving member:", error);
      alert('Failed to save member.');
    } finally {
      setIsSubmittingMember(false);
    }
  };

  const handleEditMember = (member: any) => {
    setEditingMember(member);
    setMemberName(member.name);
    setMemberRole(member.role);
    setMemberContact(member.contact || '');
    setMemberPhotoUrl(member.photoUrl || '');
    setActiveTab('Manage Members');
  };

  const handleDeleteMember = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await deleteItem('members', id);
        await loadData();
      } catch (error) {
        console.error("Error deleting member:", error);
      }
    }
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryTitle || !galleryUrl) return;
    setIsSubmittingGallery(true);
    try {
      const galleryData = {
        title: galleryTitle,
        category: galleryCategory,
        url: galleryUrl
      };

      if (editingGallery) {
        await updateItem('gallery', editingGallery.id, galleryData);
        setEditingGallery(null);
      } else {
        await addItem('gallery', galleryData);
      }

      setGalleryTitle('');
      setGalleryUrl('');
      await loadData();
      alert(editingGallery ? 'Gallery item updated successfully!' : 'Gallery item added successfully!');
    } catch (error) {
      console.error("Error saving gallery item:", error);
      alert('Failed to save gallery item.');
    } finally {
      setIsSubmittingGallery(false);
    }
  };

  const handleEditGallery = (item: any) => {
    setEditingGallery(item);
    setGalleryTitle(item.title);
    setGalleryUrl(item.url);
    setGalleryCategory(item.category || 'Events');
    setActiveTab('Manage Gallery');
  };

  const handleDeleteGallery = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this gallery item?')) {
      try {
        await deleteItem('gallery', id);
        await loadData();
      } catch (error) {
        console.error("Error deleting gallery item:", error);
      }
    }
  };

  const handleUpdateHomepage = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingHomepage(true);
    try {
      const fetchedHomepage = await getItems('homepage');
      const homepageData = {
        heroTitle,
        heroSubtitle,
        heroImageUrl,
        statsPopulation,
        statsArea,
        statsHouseholds,
        statsWards,
        sarpanchName,
        sarpanchMessage,
        sarpanchImageUrl,
        villageTaluka,
        villageDistrict,
        villageEmail,
        villageContact,
        updatedAt: new Date().toISOString()
      };

      if (fetchedHomepage && fetchedHomepage.length > 0) {
        await updateItem('homepage', fetchedHomepage[0].id, homepageData);
      } else {
        await addItem('homepage', homepageData);
      }
      
      alert('Homepage updated successfully!');
      await loadData();
    } catch (error) {
      console.error("Error updating homepage:", error);
      alert('Failed to update homepage.');
    } finally {
      setIsSubmittingHomepage(false);
    }
  };

  const sidebarLinks = [
    { name: 'Dashboard', icon: Home },
    { name: 'Manage Homepage', icon: Settings },
    { name: 'Manage Notices', icon: FileText },
    { name: 'Manage Schemes', icon: BookOpen },
    { name: 'Manage Members', icon: Users },
    { name: 'Manage Gallery', icon: ImageIcon },
    { name: 'Complaints', icon: AlertCircle },
    { name: 'Documents Upload', icon: Upload },
    { name: 'Settings', icon: Settings },
  ];

  const stats = [
    { label: 'Total Notices', value: notices.length.toString(), icon: FileText, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: 'Total Schemes', value: schemes.length.toString(), icon: BookOpen, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Total Members', value: (members.length + 6).toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Complaints', value: complaints.length.toString(), icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100' },
  ];

  return (
    <div className="flex h-screen bg-[#f4f1e1] font-sans overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#1a472a] text-white flex-shrink-0 flex flex-col h-full overflow-y-auto transition-transform transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="p-6 border-b border-[#2c5e3b] flex justify-between items-center">
          <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
            <Home size={24} /> Dashboard
          </h2>
          <button className="md:hidden text-white hover:text-gray-300" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav className="flex-1 py-4">
          <ul className="space-y-1">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.name;
              return (
                <li key={link.name}>
                  <button
                    onClick={() => {
                      setActiveTab(link.name);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
                      isActive
                        ? 'bg-[#2c5e3b] border-l-4 border-[#f1c40f] text-white'
                        : 'text-gray-300 hover:bg-[#2c5e3b] hover:text-white'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-medium text-sm">{link.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative w-full md:w-auto">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://picsum.photos/seed/village-admin/1920/1080')] bg-cover bg-center pointer-events-none"></div>

        {/* Top Header */}
        <header className="bg-[#e8f5e9] px-4 md:px-6 py-3 flex justify-between items-center relative z-10 border-b border-[#c8e6c9]">
          <div className="flex items-center gap-2 md:gap-4">
            <button className="md:hidden text-[#1a472a] hover:text-[#2c5e3b]" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600 font-medium">
              <Home size={16} />
              <span>Dashboard</span>
              <ChevronRight size={16} />
              <span className="text-[#1a472a]">{activeTab}</span>
            </div>
            <div className="sm:hidden text-[#1a472a] font-bold text-lg">{activeTab}</div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-white px-3 py-1.5 rounded-md shadow-sm border border-gray-200">
              <div className="w-6 h-6 rounded-full bg-[#1a472a] text-white flex items-center justify-center text-xs font-bold uppercase">
                {user?.username?.[0] || 'A'}
              </div>
              <span className="font-medium text-sm text-gray-700 capitalize">{user?.username || 'Admin'}</span>
            </div>
            <button 
              onClick={handleLogout}
              className="bg-[#1a472a] text-white px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-1 hover:bg-[#2c5e3b] transition-colors"
            >
              <span className="hidden sm:inline">Logout</span>
              <LogOut size={16} className="sm:hidden" />
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6 relative z-10">
          {activeTab === 'Dashboard' && (
            <div className="max-w-6xl mx-auto space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="bg-[#fdfbf7] rounded-lg p-4 shadow-sm border border-[#e8e5d1] flex items-center gap-4">
                      <div className={`p-3 rounded-md ${stat.bg} ${stat.color}`}>
                        <Icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 leading-none">{stat.value}</h3>
                        <p className="text-xs font-medium text-gray-500 mt-1">{stat.label}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Actions */}
              <div className="bg-[#fdfbf7] rounded-lg p-5 shadow-sm border border-[#e8e5d1]">
                <h2 className="text-lg font-bold text-[#1a472a] mb-1 flex items-center gap-2">
                  Quick Actions *
                </h2>
                <h3 className="text-[#8b0000] font-bold text-lg mb-1">Welcome, Admin Sachin Mane!</h3>
                <p className="text-sm text-gray-600 mb-4">Manage village notices, schemes, members, and gallery from here.</p>
                
                <div className="flex flex-wrap gap-3 items-center">
                  <div className="relative flex-1 min-w-[200px]">
                    <input type="text" placeholder="Search by name, scheme, complaint type..." className="w-full pl-8 pr-4 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none" />
                    <Search className="absolute left-2.5 top-2.5 text-gray-400" size={16} />
                  </div>
                  <span className="text-sm text-gray-500 cursor-pointer hover:text-[#1a472a]">Advanced Search</span>
                </div>

                <div className="flex flex-wrap gap-3 mt-4">
                  <button 
                    onClick={() => setActiveTab('Manage Notices')}
                    className="bg-[#1a472a] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#2c5e3b] flex items-center gap-2 shadow-sm"
                  >
                    <Plus size={16} /> Add New Notice
                  </button>
                  <button 
                    onClick={() => setActiveTab('Manage Schemes')}
                    className="bg-[#1a472a] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#2c5e3b] flex items-center gap-2 shadow-sm"
                  >
                    <Plus size={16} /> Add Scheme
                  </button>
                  <button 
                    onClick={() => setActiveTab('Manage Members')}
                    className="bg-[#1a472a] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#2c5e3b] flex items-center gap-2 shadow-sm"
                  >
                    <Users size={16} /> Add Member
                  </button>
                  <button 
                    onClick={() => setActiveTab('Manage Homepage')}
                    className="bg-[#1a472a] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#2c5e3b] flex items-center gap-2 shadow-sm"
                  >
                    <Settings size={16} /> Edit Home
                  </button>
                  <button 
                    onClick={() => setActiveTab('Manage Gallery')}
                    className="bg-gray-200 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-300 flex items-center shadow-sm"
                  >
                    <Camera size={16} />
                  </button>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Download Government Documents */}
                  <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                    <div className="bg-[#1a472a] text-white px-4 py-2 flex justify-between items-center">
                      <h2 className="text-sm font-bold flex items-center gap-2">
                        Download Government Documents *
                      </h2>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-center bg-white p-3 rounded border border-gray-200">
                        <div className="flex items-center gap-3">
                          <FileText className="text-gray-400" size={20} />
                          <div>
                            <p className="text-sm font-medium text-gray-800">PMAY Scheme Guidelines.pdf</p>
                            <p className="text-xs text-gray-500">April 24, 2024</p>
                          </div>
                        </div>
                        <span className="text-xs text-gray-500">1.2 MB</span>
                      </div>
                      <div className="flex items-center gap-3 bg-white p-3 rounded border border-gray-200">
                        <FileText className="text-gray-400" size={20} />
                        <span className="text-sm font-medium text-gray-800 flex-1">File any: pdf</span>
                        <a 
                          href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="bg-[#1a472a] text-white px-3 py-1.5 rounded text-xs font-medium hover:bg-[#2c5e3b] flex items-center gap-1"
                        >
                          <Download size={14} /> Download
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Recent Complaints */}
                  <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                    <div className="bg-[#1a472a] text-white px-4 py-2 flex justify-between items-center">
                      <h2 className="text-sm font-bold flex items-center gap-2">
                        Recent Complaints *
                      </h2>
                    </div>
                    <div className="p-4">
                      <div className="flex gap-3 mb-4">
                        <div className="relative flex-1">
                          <input type="text" placeholder="Search" className="w-full pl-8 pr-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none" />
                          <Search className="absolute left-2.5 top-2 text-gray-400" size={14} />
                        </div>
                        <select className="px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-white">
                          <option>All Complaints</option>
                          <option>Pending</option>
                          <option>Resolved</option>
                        </select>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm border-collapse">
                          <thead>
                            <tr className="border-b border-gray-200 text-gray-600">
                              <th className="py-2 px-3 font-semibold">Name</th>
                              <th className="py-2 px-3 font-semibold">Complaint Type</th>
                              <th className="py-2 px-3 font-semibold">Status</th>
                              <th className="py-2 px-3 font-semibold">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {complaints.length === 0 ? (
                              <tr><td colSpan={4} className="py-4 text-center text-gray-500">No complaints found.</td></tr>
                            ) : complaints.slice(0, 5).map((complaint) => (
                              <tr key={complaint.id} className="border-b border-gray-100 hover:bg-gray-50">
                                <td className="py-2 px-3 font-medium text-gray-800">{complaint.name}</td>
                                <td className="py-2 px-3 text-gray-600">{complaint.type}</td>
                                <td className="py-2 px-3">
                                  <select 
                                    value={complaint.status || 'Pending'} 
                                    onChange={(e) => handleUpdateComplaintStatus(complaint.id, complaint, e.target.value)}
                                    className={`px-2 py-1 rounded text-xs font-bold border outline-none ${
                                      complaint.status === 'Resolved' ? 'bg-green-100 text-green-800 border-green-200' :
                                      complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                                      'bg-orange-100 text-orange-800 border-orange-200'
                                    }`}
                                  >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Resolved">Resolved</option>
                                  </select>
                                </td>
                                <td className="py-2 px-3">
                                  <button onClick={() => handleDeleteComplaint(complaint.id)} className="text-red-600 hover:text-red-800 p-1">
                                    <Trash2 size={16} />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="mt-4 text-center">
                        <button onClick={() => setActiveTab('Complaints')} className="bg-[#1a472a] text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-[#2c5e3b] shadow-sm">
                          View All Complaints
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Advanced Features */}
                  <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] p-4">
                    <h3 className="text-[#8b0000] font-bold text-sm mb-3">Advanced Features</h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-gray-400 mt-0.5" />
                        <span><strong>Smart Search System</strong></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-gray-400 mt-0.5" />
                        <span>NLP-based search to quickly find notices, schemes, members, and complaints</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-gray-400 mt-0.5" />
                        <span><strong>Secure Login System</strong></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-gray-400 mt-0.5" />
                        <span>Ensuring secure access for authorized users only.</span>
                      </li>
                    </ul>
                  </div>

                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Analytics Dashboard */}
                  <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                    <div className="bg-[#1a472a] text-white px-4 py-2">
                      <h2 className="text-sm font-bold">Analytics Dashboard</h2>
                    </div>
                    <div className="p-4">
                      <h3 className="text-xs font-semibold text-gray-500 mb-3 text-center">Complaints Overview</h3>
                      <div className="flex justify-center mb-4 relative">
                        {/* Placeholder for Pie Chart */}
                        <div className="w-24 h-24 rounded-full border-[12px] border-green-500 border-t-blue-500 border-r-orange-500 relative flex items-center justify-center">
                        </div>
                        {/* Labels */}
                        <div className="absolute top-0 right-4 bg-green-100 text-green-800 text-[10px] px-1 rounded font-bold">{complaints.filter(c => c.status === 'Resolved').length} Resolved</div>
                        <div className="absolute bottom-4 right-0 bg-blue-100 text-blue-800 text-[10px] px-1 rounded font-bold">{complaints.filter(c => c.status === 'In Progress').length} In Progress</div>
                        <div className="absolute bottom-0 left-4 bg-orange-100 text-orange-800 text-[10px] px-1 rounded font-bold">{complaints.filter(c => c.status === 'Pending' || !c.status).length} Pending</div>
                      </div>
                      <div className="text-center text-xs text-gray-500 cursor-pointer hover:text-[#1a472a]">
                        Monthly Data ⟲
                      </div>
                    </div>
                  </div>

                  {/* Document Upload */}
                  <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                    <div className="bg-[#1a472a] text-white px-4 py-2">
                      <h2 className="text-sm font-bold">Document Upload *</h2>
                    </div>
                    <div className="p-4 space-y-3">
                      <select className="w-full px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-white">
                        <option>Select file</option>
                      </select>
                      <div className="text-right">
                        <button className="bg-[#1a472a] text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-[#2c5e3b] shadow-sm">
                          Upload
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] p-4">
                    <h3 className="text-[#8b0000] font-bold text-sm mb-3">Benefits</h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-gray-400 mt-0.5" />
                        <span>Improves transparency</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-gray-400 mt-0.5" />
                        <span>Faster complaint resolution</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-gray-400 mt-0.5" />
                        <span>Easy data management</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-gray-400 mt-0.5" />
                        <span>Better communication with citizens</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-gray-400 mt-0.5" />
                        <span>Digital transformation of village</span>
                      </li>
                    </ul>
                    <div className="flex gap-2 mt-4">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs cursor-pointer">f</div>
                      <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center text-white text-xs cursor-pointer">t</div>
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs cursor-pointer">w</div>
                      <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs cursor-pointer">y</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Manage Homepage' && (
            <div className="max-w-6xl mx-auto space-y-6 pb-10">
              <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                <div className="bg-[#1a472a] text-white px-4 py-2">
                  <h2 className="text-sm font-bold">Hero Section</h2>
                </div>
                <div className="p-4">
                  <form onSubmit={handleUpdateHomepage} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Hero Title</label>
                        <input 
                          type="text" 
                          value={heroTitle}
                          onChange={(e) => setHeroTitle(e.target.value)}
                          placeholder="e.g. Welcome to Gram Panchayat Sonaichiwadi" 
                          className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Hero Subtitle</label>
                        <input 
                          type="text" 
                          value={heroSubtitle}
                          onChange={(e) => setHeroSubtitle(e.target.value)}
                          placeholder="e.g. Committed to sustainable development and digital empowerment" 
                          className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                        />
                      </div>
                      <div className="space-y-1 md:col-span-2">
                        <label className="text-sm font-medium text-gray-700">Hero Image URL</label>
                        <input 
                          type="url" 
                          value={heroImageUrl}
                          onChange={(e) => setHeroImageUrl(e.target.value)}
                          placeholder="Enter high quality background image URL" 
                          className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <h3 className="text-sm font-bold text-[#1a472a] mb-3">Village Statistics</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-medium text-gray-600">Population</label>
                          <input 
                            type="text" 
                            value={statsPopulation}
                            onChange={(e) => setStatsPopulation(e.target.value)}
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-medium text-gray-600">Area (sq km)</label>
                          <input 
                            type="text" 
                            value={statsArea}
                            onChange={(e) => setStatsArea(e.target.value)}
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-medium text-gray-600">Households</label>
                          <input 
                            type="text" 
                            value={statsHouseholds}
                            onChange={(e) => setStatsHouseholds(e.target.value)}
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-medium text-gray-600">Wards</label>
                          <input 
                            type="text" 
                            value={statsWards}
                            onChange={(e) => setStatsWards(e.target.value)}
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <h3 className="text-sm font-bold text-[#1a472a] mb-3">Village Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-sm font-medium text-gray-700">Taluka</label>
                          <input 
                            type="text" 
                            value={villageTaluka}
                            onChange={(e) => setVillageTaluka(e.target.value)}
                            placeholder="e.g. Tuljapur" 
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm font-medium text-gray-700">District</label>
                          <input 
                            type="text" 
                            value={villageDistrict}
                            onChange={(e) => setVillageDistrict(e.target.value)}
                            placeholder="e.g. Dharashiv" 
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm font-medium text-gray-700">Official Email</label>
                          <input 
                            type="email" 
                            value={villageEmail}
                            onChange={(e) => setVillageEmail(e.target.value)}
                            placeholder="e.g. info@sonaichiwadi.in" 
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm font-medium text-gray-700">Contact Number</label>
                          <input 
                            type="text" 
                            value={villageContact}
                            onChange={(e) => setVillageContact(e.target.value)}
                            placeholder="e.g. +91 9876543210" 
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <h3 className="text-sm font-bold text-[#1a472a] mb-3">Sarpanch's Message</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-sm font-medium text-gray-700">Sarpanch Name</label>
                          <input 
                            type="text" 
                            value={sarpanchName}
                            onChange={(e) => setSarpanchName(e.target.value)}
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm font-medium text-gray-700">Sarpanch Image URL</label>
                          <input 
                            type="url" 
                            value={sarpanchImageUrl}
                            onChange={(e) => setSarpanchImageUrl(e.target.value)}
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          />
                        </div>
                        <div className="space-y-1 md:col-span-2">
                          <label className="text-sm font-medium text-gray-700">Message</label>
                          <textarea 
                            rows={4}
                            value={sarpanchMessage}
                            onChange={(e) => setSarpanchMessage(e.target.value)}
                            className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50 resize-none" 
                          ></textarea>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 flex justify-end">
                      <button 
                        type="submit" 
                        disabled={isSubmittingHomepage}
                        className="bg-[#1a472a] text-white px-8 py-2 rounded text-sm font-bold hover:bg-[#2c5e3b] shadow-md disabled:opacity-50 flex items-center gap-2"
                      >
                        {isSubmittingHomepage ? 'Updating...' : 'Save All Changes'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'Manage Notices' && (
            <div className="max-w-6xl mx-auto space-y-6">
              {/* Notice Upload Form */}
              <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                <div className="bg-[#1a472a] text-white px-4 py-2 flex justify-between items-center">
                  <h2 className="text-sm font-bold">{editingNotice ? 'Edit Notice' : 'Add New Notice'}</h2>
                  {editingNotice && (
                    <button 
                      onClick={() => {
                        setEditingNotice(null);
                        setNoticeTitle('');
                        setNoticeDesc('');
                        setNoticeFileUrl('');
                      }}
                      className="text-xs bg-red-600 hover:bg-red-700 px-2 py-1 rounded"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <div className="p-4">
                  <form onSubmit={handleAddNotice} className="space-y-3 max-w-3xl">
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Title</label>
                      <input 
                        type="text" 
                        value={noticeTitle}
                        onChange={(e) => setNoticeTitle(e.target.value)}
                        placeholder="Enter notice title" 
                        className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                        required
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Description</label>
                      <div className="flex-1 relative">
                        <input 
                          type="text" 
                          value={noticeDesc}
                          onChange={(e) => setNoticeDesc(e.target.value)}
                          placeholder="Enter notice description"
                          className="w-full pl-8 pr-3 py-1.5 text-sm rounded border border-gray-300 bg-gray-50 outline-none focus:ring-1 focus:ring-[#1a472a]" 
                          required
                        />
                        <FileText className="absolute left-2.5 top-2 text-gray-400" size={14} />
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">File URL</label>
                      <div className="flex-1 flex items-center gap-2">
                        <div className="flex-1 relative">
                          <input 
                            type="url" 
                            value={noticeFileUrl}
                            onChange={(e) => setNoticeFileUrl(e.target.value)}
                            placeholder="Optional file URL (e.g., PDF link)"
                            className="w-full pl-8 pr-3 py-1.5 text-sm rounded border border-gray-300 bg-gray-50 outline-none focus:ring-1 focus:ring-[#1a472a]" 
                          />
                          <Upload className="absolute left-2.5 top-2 text-gray-400" size={14} />
                        </div>
                        <button 
                          type="submit" 
                          disabled={isSubmittingNotice}
                          className="bg-[#1a472a] text-white px-6 py-1.5 rounded text-sm font-medium hover:bg-[#2c5e3b] shadow-sm disabled:opacity-50"
                        >
                          {isSubmittingNotice ? (editingNotice ? 'Updating...' : 'Publishing...') : (editingNotice ? 'Update Notice' : 'Publish')}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* Notices List */}
              <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                <div className="bg-[#1a472a] text-white px-4 py-2">
                  <h2 className="text-sm font-bold">Existing Notices</h2>
                </div>
                <div className="p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 text-gray-600">
                          <th className="py-2 px-3 font-semibold">Title</th>
                          <th className="py-2 px-3 font-semibold">Date</th>
                          <th className="py-2 px-3 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {notices.length === 0 ? (
                          <tr><td colSpan={3} className="py-4 text-center text-gray-500">No notices found.</td></tr>
                        ) : notices.map((notice) => (
                          <tr key={notice.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-2 px-3 font-medium text-gray-800">{notice.title}</td>
                            <td className="py-2 px-3 text-gray-600">{notice.date}</td>
                            <td className="py-2 px-3 flex gap-2">
                              <button onClick={() => handleEditNotice(notice)} className="text-blue-600 hover:text-blue-800 p-1" title="Edit">
                                <Edit size={16} />
                              </button>
                              <button onClick={() => handleDeleteNotice(notice.id)} className="text-red-600 hover:text-red-800 p-1" title="Delete">
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Manage Schemes' && (
            <div className="max-w-6xl mx-auto space-y-6">
              {/* Scheme Upload Form */}
              <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                <div className="bg-[#1a472a] text-white px-4 py-2 flex justify-between items-center">
                  <h2 className="text-sm font-bold">{editingScheme ? 'Edit Scheme' : 'Add New Scheme'}</h2>
                  {editingScheme && (
                    <button 
                      onClick={() => {
                        setEditingScheme(null);
                        setSchemeTitle('');
                        setSchemeDesc('');
                        setSchemeCategory('Central');
                        setSchemeBenefits('');
                        setSchemeEligibility('');
                        setSchemeFileUrl('');
                      }}
                      className="text-xs bg-red-600 hover:bg-red-700 px-2 py-1 rounded"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <div className="p-4">
                  <form onSubmit={handleAddScheme} className="space-y-3 max-w-3xl">
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Title</label>
                      <input 
                        type="text" 
                        value={schemeTitle}
                        onChange={(e) => setSchemeTitle(e.target.value)}
                        placeholder="Enter scheme title" 
                        className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                        required
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Description</label>
                      <div className="flex-1 relative">
                        <input 
                          type="text" 
                          value={schemeDesc}
                          onChange={(e) => setSchemeDesc(e.target.value)}
                          placeholder="Enter scheme description"
                          className="w-full pl-8 pr-3 py-1.5 text-sm rounded border border-gray-300 bg-gray-50 outline-none focus:ring-1 focus:ring-[#1a472a]" 
                          required
                        />
                        <BookOpen className="absolute left-2.5 top-2 text-gray-400" size={14} />
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Category</label>
                      <select 
                        value={schemeCategory}
                        onChange={(e) => setSchemeCategory(e.target.value)}
                        className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50"
                        required
                      >
                        <option value="Central">Central Scheme</option>
                        <option value="State">State Scheme</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Benefits</label>
                      <input 
                        type="text" 
                        value={schemeBenefits}
                        onChange={(e) => setSchemeBenefits(e.target.value)}
                        placeholder="Key benefits of the scheme"
                        className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Eligibility</label>
                      <input 
                        type="text" 
                        value={schemeEligibility}
                        onChange={(e) => setSchemeEligibility(e.target.value)}
                        placeholder="Who can apply?"
                        className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">File URL</label>
                      <div className="flex-1 flex items-center gap-2">
                        <div className="flex-1 relative">
                          <input 
                            type="url" 
                            value={schemeFileUrl}
                            onChange={(e) => setSchemeFileUrl(e.target.value)}
                            placeholder="Optional file URL (e.g., PDF link)"
                            className="w-full pl-8 pr-3 py-1.5 text-sm rounded border border-gray-300 bg-gray-50 outline-none focus:ring-1 focus:ring-[#1a472a]" 
                          />
                          <Upload className="absolute left-2.5 top-2 text-gray-400" size={14} />
                        </div>
                        <button 
                          type="submit" 
                          disabled={isSubmittingScheme}
                          className="bg-[#1a472a] text-white px-6 py-1.5 rounded text-sm font-medium hover:bg-[#2c5e3b] shadow-sm disabled:opacity-50"
                        >
                          {isSubmittingScheme ? (editingScheme ? 'Updating...' : 'Publishing...') : (editingScheme ? 'Update Scheme' : 'Publish')}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* Schemes List */}
              <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                <div className="bg-[#1a472a] text-white px-4 py-2">
                  <h2 className="text-sm font-bold">Existing Schemes</h2>
                </div>
                <div className="p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 text-gray-600">
                          <th className="py-2 px-3 font-semibold">Title</th>
                          <th className="py-2 px-3 font-semibold">Category</th>
                          <th className="py-2 px-3 font-semibold">Date</th>
                          <th className="py-2 px-3 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {schemes.length === 0 ? (
                          <tr><td colSpan={4} className="py-4 text-center text-gray-500">No schemes found.</td></tr>
                        ) : schemes.map((scheme) => (
                          <tr key={scheme.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-2 px-3 font-medium text-gray-800">{scheme.title}</td>
                            <td className="py-2 px-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                scheme.category === 'Central' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                              }`}>
                                {scheme.category || 'Central'}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-gray-600">{scheme.date}</td>
                            <td className="py-2 px-3 flex gap-2">
                              <button onClick={() => handleEditScheme(scheme)} className="text-blue-600 hover:text-blue-800 p-1" title="Edit">
                                <Edit size={16} />
                              </button>
                              <button onClick={() => handleDeleteScheme(scheme.id)} className="text-red-600 hover:text-red-800 p-1" title="Delete">
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Complaints' && (
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                <div className="bg-[#1a472a] text-white px-4 py-2">
                  <h2 className="text-sm font-bold">All Complaints</h2>
                </div>
                <div className="p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 text-gray-600">
                          <th className="py-2 px-3 font-semibold">Name</th>
                          <th className="py-2 px-3 font-semibold">Mobile</th>
                          <th className="py-2 px-3 font-semibold">Type</th>
                          <th className="py-2 px-3 font-semibold">Description</th>
                          <th className="py-2 px-3 font-semibold">Status</th>
                          <th className="py-2 px-3 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {complaints.length === 0 ? (
                          <tr><td colSpan={6} className="py-4 text-center text-gray-500">No complaints found.</td></tr>
                        ) : complaints.map((complaint) => (
                          <tr key={complaint.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-2 px-3 font-medium text-gray-800">{complaint.name}</td>
                            <td className="py-2 px-3 text-gray-600">{complaint.mobile}</td>
                            <td className="py-2 px-3 text-gray-600">{complaint.type}</td>
                            <td className="py-2 px-3 text-gray-600 max-w-xs truncate" title={complaint.description}>{complaint.description}</td>
                            <td className="py-2 px-3">
                              <select 
                                value={complaint.status || 'Pending'} 
                                onChange={(e) => handleUpdateComplaintStatus(complaint.id, complaint, e.target.value)}
                                className={`px-2 py-1 rounded text-xs font-bold border outline-none ${
                                  complaint.status === 'Resolved' ? 'bg-green-100 text-green-800 border-green-200' :
                                  complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                                  'bg-orange-100 text-orange-800 border-orange-200'
                                }`}
                              >
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                              </select>
                            </td>
                            <td className="py-2 px-3">
                              <button onClick={() => handleDeleteComplaint(complaint.id)} className="text-red-600 hover:text-red-800 p-1">
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Manage Members' && (
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                <div className="bg-[#1a472a] text-white px-4 py-2 flex justify-between items-center">
                  <h2 className="text-sm font-bold">{editingMember ? 'Edit Member' : 'Add New Member'}</h2>
                  {editingMember && (
                    <button 
                      onClick={() => {
                        setEditingMember(null);
                        setMemberName('');
                        setMemberRole('');
                        setMemberContact('');
                        setMemberPhotoUrl('');
                      }}
                      className="text-xs bg-red-600 hover:bg-red-700 px-2 py-1 rounded"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <div className="p-4">
                  <form onSubmit={handleAddMember} className="space-y-3 max-w-3xl">
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Name</label>
                      <input 
                        type="text" 
                        value={memberName}
                        onChange={(e) => setMemberName(e.target.value)}
                        placeholder="Enter member name" 
                        className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                        required
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Role</label>
                      <input 
                        type="text" 
                        value={memberRole}
                        onChange={(e) => setMemberRole(e.target.value)}
                        placeholder="Enter role (e.g. Sarpanch)" 
                        className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                        required
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Contact</label>
                      <input 
                        type="text" 
                        value={memberContact}
                        onChange={(e) => setMemberContact(e.target.value)}
                        placeholder="Enter contact number" 
                        className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Photo URL</label>
                      <div className="flex-1 flex items-center gap-2">
                        <input 
                          type="url" 
                          value={memberPhotoUrl}
                          onChange={(e) => setMemberPhotoUrl(e.target.value)}
                          placeholder="Optional photo URL" 
                          className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                        />
                        <button 
                          type="submit" 
                          disabled={isSubmittingMember}
                          className="bg-[#1a472a] text-white px-6 py-1.5 rounded text-sm font-medium hover:bg-[#2c5e3b] shadow-sm disabled:opacity-50"
                        >
                          {isSubmittingMember ? (editingMember ? 'Updating...' : 'Adding...') : (editingMember ? 'Update Member' : 'Add Member')}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                <div className="bg-[#1a472a] text-white px-4 py-2">
                  <h2 className="text-sm font-bold">Existing Members</h2>
                </div>
                <div className="p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200 text-gray-600">
                          <th className="py-2 px-3 font-semibold">Name</th>
                          <th className="py-2 px-3 font-semibold">Role</th>
                          <th className="py-2 px-3 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {members.length === 0 ? (
                          <tr><td colSpan={3} className="py-4 text-center text-gray-500">No members found.</td></tr>
                        ) : members.map((member) => (
                          <tr key={member.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-2 px-3 font-medium text-gray-800">{member.name}</td>
                            <td className="py-2 px-3 text-gray-600">{member.role}</td>
                            <td className="py-2 px-3 flex gap-2">
                              <button onClick={() => handleEditMember(member)} className="text-blue-600 hover:text-blue-800 p-1" title="Edit">
                                <Edit size={16} />
                              </button>
                              <button onClick={() => handleDeleteMember(member.id)} className="text-red-600 hover:text-red-800 p-1" title="Delete">
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Manage Gallery' && (
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                <div className="bg-[#1a472a] text-white px-4 py-2 flex justify-between items-center">
                  <h2 className="text-sm font-bold">{editingGallery ? 'Edit Gallery Item' : 'Add New Gallery Item'}</h2>
                  {editingGallery && (
                    <button 
                      onClick={() => {
                        setEditingGallery(null);
                        setGalleryTitle('');
                        setGalleryUrl('');
                        setGalleryCategory('Events');
                      }}
                      className="text-xs bg-red-600 hover:bg-red-700 px-2 py-1 rounded"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
                <div className="p-4">
                  <form onSubmit={handleAddGallery} className="space-y-3 max-w-3xl">
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Title</label>
                      <input 
                        type="text" 
                        value={galleryTitle}
                        onChange={(e) => setGalleryTitle(e.target.value)}
                        placeholder="Enter image title" 
                        className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                        required
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Category</label>
                      <select 
                        value={galleryCategory}
                        onChange={(e) => setGalleryCategory(e.target.value)}
                        className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50"
                      >
                        <option value="Events">Events</option>
                        <option value="Infrastructure">Infrastructure</option>
                        <option value="Culture">Culture</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-4">
                      <label className="w-24 text-sm font-medium text-gray-700">Image URL</label>
                      <div className="flex-1 flex items-center gap-2">
                        <input 
                          type="url" 
                          value={galleryUrl}
                          onChange={(e) => setGalleryUrl(e.target.value)}
                          placeholder="Enter image URL" 
                          className="flex-1 px-3 py-1.5 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-[#1a472a] outline-none bg-gray-50" 
                          required
                        />
                        <button 
                          type="submit" 
                          disabled={isSubmittingGallery}
                          className="bg-[#1a472a] text-white px-6 py-1.5 rounded text-sm font-medium hover:bg-[#2c5e3b] shadow-sm disabled:opacity-50"
                        >
                          {isSubmittingGallery ? (editingGallery ? 'Updating...' : 'Adding...') : (editingGallery ? 'Update Image' : 'Add Image')}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              <div className="bg-[#fdfbf7] rounded-lg shadow-sm border border-[#e8e5d1] overflow-hidden">
                <div className="bg-[#1a472a] text-white px-4 py-2">
                  <h2 className="text-sm font-bold">Existing Gallery Items</h2>
                </div>
                <div className="p-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {galleryItems.length === 0 ? (
                      <div className="col-span-4 py-4 text-center text-gray-500">No gallery items found.</div>
                    ) : galleryItems.map((item) => (
                      <div key={item.id} className="relative group rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                        <img src={item.url} alt={item.title} className="w-full aspect-square object-cover" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <button onClick={() => handleEditGallery(item)} className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700" title="Edit">
                            <Edit size={16} />
                          </button>
                          <button onClick={() => handleDeleteGallery(item.id)} className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700" title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className="p-2 bg-white text-xs font-medium truncate">{item.title}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {['Documents Upload', 'Settings'].includes(activeTab) && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-500">
                <h2 className="text-2xl font-bold mb-2">{activeTab} Module</h2>
                <p>This section is under development.</p>
                <div className="mt-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200 text-left max-w-md mx-auto">
                  <h3 className="font-bold text-[#1a472a] mb-2">Dummy Info:</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Module version: 1.0.4-beta</li>
                    <li>Last sync: {new Date().toLocaleDateString()}</li>
                    <li>Database status: Connected</li>
                    <li>Permissions: Full Access (Admin)</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <footer className="text-center py-3 text-xs text-gray-500 relative z-10 bg-transparent">
          Admin Panel © 2024 | Gram Panchayat Sonaichiwadi. All Rights Reserved.
        </footer>
      </main>
    </div>
  );
}
