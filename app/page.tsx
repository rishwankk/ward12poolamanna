'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FilePlus2, LayoutDashboard, ChevronRight, Users, Building2, Linkedin, Instagram } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden relative">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-200/30 rounded-full blur-3xl dark:bg-purple-900/20" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl dark:bg-indigo-900/20" />
      </div>

      <div className="max-w-4xl w-full z-10">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-semibold mb-6 border border-indigo-200 dark:border-indigo-800">
            Ward 12 Development
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
            വിവര ശേഖരണ <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">പോർട്ടൽ</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            വാർഡിന്റെ വികസനത്തിനായി വിവരങ്ങൾ ശേഖരിക്കാനും വിശകലനം ചെയ്യാനുമുള്ള ഔദ്യോഗിക സംവിധാനം.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 px-4">
          
          {/* New Entry Card */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Link href="/new-entry" className="group block h-full">
              <div className="h-full bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 dark:bg-indigo-900/20 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                
                <div className="relative z-10 flex flex-col h-full items-start">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 shadow-inner">
                    <FilePlus2 className="w-7 h-7" />
                  </div>
                  
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    പുതിയ വിവരങ്ങൾ ചേർക്കുക
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 mb-8 flex-grow">
                    വീടുകളിലെ വിവരങ്ങൾ, അംഗങ്ങളുടെ എണ്ണം, മറ്റ് വിശദാംശങ്ങൾ എന്നിവ രേഖപ്പെടുത്താം.
                  </p>
                  
                  <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-semibold group-hover:translate-x-2 transition-transform">
                    ഫോം തുറക്കുക <ChevronRight className="w-5 h-5 ml-1" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Dashboard Card */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Link href="/dashboard/login" className="group block h-full">
              <div className="h-full bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 dark:bg-purple-900/20 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                
                <div className="relative z-10 flex flex-col h-full items-start">
                  <div className="w-14 h-14 rounded-2xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300 shadow-inner">
                    <LayoutDashboard className="w-7 h-7" />
                  </div>
                  
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    വിവരങ്ങൾ കാണുക
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 mb-8 flex-grow">
                    ശേഖരിച്ച വിവരങ്ങൾ പരിശോധിക്കാനും, ഫിൽറ്റർ ചെയ്യാനും ഡാഷ്ബോർഡ് സന്ദർശിക്കുക.
                  </p>
                  
                  <div className="flex items-center text-purple-600 dark:text-purple-400 font-semibold group-hover:translate-x-2 transition-transform">
                    ഡാഷ്ബോർഡ് <ChevronRight className="w-5 h-5 ml-1" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

        </div>

        {/* Footer Stats / Info */}
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.6, duration: 0.5 }}
           className="mt-16 sm:mt-24 grid grid-cols-2 gap-8 max-w-2xl mx-auto text-center"
        >
          
        </motion.div>

        {/* Creator Info */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.8, duration: 0.5 }}
           className="mt-16 text-center"
        >
          <div className="inline-flex flex-col items-center p-4 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700">
             <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">Created with ❤️ by <span className="font-semibold text-gray-800 dark:text-white">Rishwan</span></p>
             <div className="flex items-center gap-4">
                <a 
                   href="https://linkedin.com/in/rishwank" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-gray-400 hover:text-[#0077b5] transition-colors"
                >
                   <Linkedin className="w-5 h-5" />
                </a>
                <a 
                   href="https://www.instagram.com/__rishwan__" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-gray-400 hover:text-[#E4405F] transition-colors"
                >
                   <Instagram className="w-5 h-5" />
                </a>
             </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
