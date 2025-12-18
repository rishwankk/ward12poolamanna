'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
// ... imports
import { Search, Filter, AlertCircle, User, Phone, Users, Activity, HelpCircle, ArrowLeft, Trash2, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

interface Entry {
  _id: string;
  headOfFamilyName: string;
  mobileNumber: string;
  totalMembers: number;
  hasPatients: string;
  patientDetails?: string;
  hasDisabled: string;
  disabilityDetails?: string;
  otherDifficulties?: string;
  developmentSuggestions?: string;
  createdAt: string;
}

export default function Dashboard() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const router = useRouter();

  const handleLogout = () => {
    Cookies.remove('auth');
    router.push('/dashboard/login');
  };

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterPatients, setFilterPatients] = useState('');
  const [filterDisabled, setFilterDisabled] = useState('');
  // ... other state
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchEntries = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (filterPatients) params.append('hasPatients', filterPatients);
      if (filterDisabled) params.append('hasDisabled', filterDisabled);

      const res = await fetch(`/api/entries?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setEntries(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch entries', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete the entry for ${name}?`)) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/entries/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      
      if (data.success) {
        setEntries((prev) => prev.filter((entry) => entry._id !== id));
      } else {
        alert('Failed to delete entry');
      }
    } catch (error) {
      console.error('Error deleting entry:', error);
      alert('Error deleting entry');
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    const debounce = setTimeout(() => {
      fetchEntries();
    }, 500);
    return () => clearTimeout(debounce);
  }, [search, filterPatients, filterDisabled]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
      {/* ... header and filters ... */}
      <div className="max-w-7xl mx-auto">
        {/* ... (keep existing header and filters) ... */}
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <ArrowLeft className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            </Link>
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">ഡാഷ്ബോർഡ്</h1>
                <p className="text-gray-500 dark:text-gray-400">ശേഖരിച്ച വിവരങ്ങൾ</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm">
                <span className="text-sm font-medium px-2 text-gray-500">ആകെ: {entries.length}</span>
             </div>
             <button 
               onClick={handleLogout}
               className="bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-900/20 dark:hover:bg-red-900/40 dark:text-red-400 p-2 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
             >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Logout</span>
             </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="പേര് / മൊബൈൽ തിരയുക..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-indigo-50 outline-none transition-all"
            />
          </div>
          
          <div className="relative">
             <Activity className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
             <select
                value={filterPatients}
                onChange={(e) => setFilterPatients(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-indigo-50 outline-none appearance-none cursor-pointer"
             >
                <option value="">രോഗികൾ (എല്ലാം)</option>
                <option value="Yes">ഉണ്ട്</option>
                <option value="No">ഇല്ല</option>
             </select>
          </div>

          <div className="relative">
             <HelpCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
             <select
                value={filterDisabled}
                onChange={(e) => setFilterDisabled(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-indigo-50 outline-none appearance-none cursor-pointer"
             >
                <option value="">വികലാംഗർ (എല്ലാം)</option>
                <option value="Yes">ഉണ്ട്</option>
                <option value="No">ഇല്ല</option>
             </select>
          </div>
        </div>

        {/* List */}
        {loading ? (
           <div className="flex justify-center items-center py-20">
             <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <AnimatePresence>
              {entries.map((entry) => (
                <motion.div
                  key={entry._id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  layout
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-100 dark:border-gray-700 relative group"
                >
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                           <User className="w-4 h-4 text-indigo-500" />
                           {entry.headOfFamilyName}
                        </h3>
                        <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                           <Phone className="w-3 h-3" /> {entry.mobileNumber}
                        </p>
                      </div>
                       <div className="flex flex-col items-end gap-2">
                          <span className="bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full font-medium border border-indigo-100">
                            {new Date(entry.createdAt).toLocaleDateString()}
                          </span>
                           <button
                             onClick={() => handleDelete(entry._id, entry.headOfFamilyName)}
                             disabled={deletingId === entry._id}
                             className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-50"
                             title="Delete Entry"
                           >
                             {deletingId === entry._id ? (
                               <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" /> 
                             ) : (
                               <Trash2 className="w-4 h-4" />
                             )}
                           </button>
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                       <div className="bg-gray-50 dark:bg-gray-700/50 p-2 rounded-lg">
                          <span className="text-gray-500 block text-xs">അംഗങ്ങൾ</span>
                          <span className="font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-1">
                             <Users className="w-3 h-3" /> {entry.totalMembers}
                          </span>
                       </div>
                    </div>

                    <div className="space-y-3">
                       {entry.hasPatients === 'Yes' && (
                         <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-100 dark:border-red-800/30">
                            <p className="text-xs font-semibold text-red-600 mb-1 flex items-center gap-1">
                               <AlertCircle className="w-3 h-3" /> രോഗവിവരം
                            </p>
                            <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">{entry.patientDetails}</p>
                         </div>
                       )}

                       {entry.hasDisabled === 'Yes' && (
                         <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg border border-orange-100 dark:border-orange-800/30">
                            <p className="text-xs font-semibold text-orange-600 mb-1 flex items-center gap-1">
                               <HelpCircle className="w-3 h-3" /> വികലാംഗർ
                            </p>
                            <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">{entry.disabilityDetails}</p>
                         </div>
                       )}
                    </div>
                    
                    {(entry.otherDifficulties || entry.developmentSuggestions) && (
                        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                            {entry.otherDifficulties && (
                                <div className="mb-2">
                                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">മറ്റു പ്രയാസങ്ങൾ</span>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">{entry.otherDifficulties}</p>
                                </div>
                            )}
                             {entry.developmentSuggestions && (
                                <div>
                                    <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">നിർദ്ദേശങ്ങൾ</span>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">{entry.developmentSuggestions}</p>
                                </div>
                            )}
                        </div>
                    )}

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {!loading && entries.length === 0 && (
                <div className="col-span-full text-center py-12 text-gray-400">
                    <Filter className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    <p>വിവരങ്ങൾ ലഭ്യമല്ല</p>
                </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
