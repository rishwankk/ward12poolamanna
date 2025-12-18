'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { FormField } from '../components/FormField';
import { Send, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState({
    headOfFamilyName: '',
    mobileNumber: '',
    totalMembers: '',
    hasPatients: 'No',
    patientDetails: '',
    hasDisabled: 'No',
    disabilityDetails: '',
    otherDifficulties: '',
    developmentSuggestions: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/entries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');

      setIsSuccess(true);
      // Reset form after success animation
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
            headOfFamilyName: '',
            mobileNumber: '',
            totalMembers: '',
            hasPatients: 'No',
            patientDetails: '',
            hasDisabled: 'No',
            disabilityDetails: '',
            otherDifficulties: '',
            developmentSuggestions: '',
        });
      }, 3000);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 p-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl text-center max-w-sm w-full"
        >
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="w-16 h-16 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">നന്ദി!</h2>
          <p className="text-gray-600 dark:text-gray-300">വിവരങ്ങൾ വിജയകരമായി രേഖപ്പെടുത്തിയിരിക്കുന്നു.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="bg-indigo-600 px-6 py-8 text-center text-white">
            <div className="flex justify-between items-center mb-2">
                <Link href="/" className="text-indigo-200 hover:text-white transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <h1 className="text-3xl font-bold flex-1 text-center pr-6">വിവര ശേഖരണം</h1>
            </div>
            <p className="text-indigo-100">വാർഡ് 12 - വിവര ശേഖരണ ഫോം</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            <FormField
              label="കുടുംബ നാഥന്റെ പേര്"
              name="headOfFamilyName"
              value={formData.headOfFamilyName}
              onChange={handleChange}
              required
              placeholder="പേര് നൽകുക"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormField
                label="മൊബൈൽ നമ്പർ"
                name="mobileNumber"
                type="tel"
                value={formData.mobileNumber}
                onChange={handleChange}
                required
                placeholder="9876543210"
              />
              <FormField
                label="വീട്ടിലെ ആകെ അംഗങ്ങൾ"
                name="totalMembers"
                type="number"
                value={formData.totalMembers}
                onChange={handleChange}
                required
                placeholder="എണ്ണം"
              />
            </div>

            {/* Disease Section */}
            <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl border border-gray-100 dark:border-gray-700">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                രോഗവസ്ഥയിൽ കഴിയുന്നവർ ഉണ്ടോ?
              </label>
              <div className="flex space-x-4">
                {['Yes', 'No'].map((option) => (
                  <label key={option} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasPatients"
                      checked={formData.hasPatients === option}
                      onChange={() => handleRadioChange('hasPatients', option)}
                      className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-gray-700 dark:text-gray-300">{option === 'Yes' ? 'ഉണ്ട്' : 'ഇല്ല'}</span>
                  </label>
                ))}
              </div>

              <AnimatePresence>
                {formData.hasPatients === 'Yes' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <FormField
                      label="ഉണ്ടെങ്കിൽ രോഗിയുടെ പേര്, രോഗം"
                      name="patientDetails"
                      textarea
                      value={formData.patientDetails}
                      onChange={handleChange}
                      placeholder="വിശദാംശങ്ങൾ നൽകുക"
                      className="mt-2"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Disability Section */}
            <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl border border-gray-100 dark:border-gray-700">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                വികലാംഗതയുള്ളവർ ഉണ്ടോ?
              </label>
              <div className="flex space-x-4">
                {['Yes', 'No'].map((option) => (
                  <label key={option} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="hasDisabled"
                      checked={formData.hasDisabled === option}
                      onChange={() => handleRadioChange('hasDisabled', option)}
                      className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-gray-700 dark:text-gray-300">{option === 'Yes' ? 'ഉണ്ട്' : 'ഇല്ല'}</span>
                  </label>
                ))}
              </div>

              <AnimatePresence>
                {formData.hasDisabled === 'Yes' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <FormField
                      label="ഉണ്ടെങ്കിൽ പേര്, വികലാംഗതയുടെ സ്വഭാവം"
                      name="disabilityDetails"
                      textarea
                      value={formData.disabilityDetails}
                      onChange={handleChange}
                      placeholder="വിശദാംശങ്ങൾ നൽകുക"
                      className="mt-2"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <FormField
              label="കുടുംബത്തിലെ മറ്റു പ്രയാസങ്ങൾ"
              name="otherDifficulties"
              textarea
              value={formData.otherDifficulties}
              onChange={handleChange}
              placeholder="മറ്റു പ്രയാസങ്ങൾ രേഖപ്പെടുത്തുക"
            />

            <FormField
              label="പ്രദേശത്തെ വികസനവുമായി ബന്ധപ്പെട്ട നിർദ്ദേശം"
              name="developmentSuggestions"
              textarea
              value={formData.developmentSuggestions}
              onChange={handleChange}
              placeholder="നിർദ്ദേശങ്ങൾ രേഖപ്പെടുത്തുക"
            />

            {error && (
              <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-[0.98]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>സമർപ്പിക്കുന്നു...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>വിവരങ്ങൾ സമർപ്പിക്കുക</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
        
        <p className="text-center text-gray-500 text-sm mt-6">
          Created for Ward 12 Development
        </p>
      </div>
    </div>
  );
}
