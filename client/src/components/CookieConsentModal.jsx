import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';

const CookieConsentModal = () => {
  // State to control the visibility of the entire modal
  const [showModal, setShowModal] = useState(false);
  // State to toggle between the main view and the settings view
  const [showSettings, setShowSettings] = useState(false);

  // State to manage the user's choices for different cookie types
  const [preferences, setPreferences] = useState({
    analytics: true, // e.g., Google Analytics
    marketing: true, // e.g., Facebook Pixel
  });

  // Check for consent on initial load
  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      setShowModal(true);
    }
  }, []);

  const handlePreferenceChange = (key) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const saveConsent = (consentPreferences) => {
    // We store the fact that consent has been given, along with the specific choices
    const consentData = {
      consentGiven: true,
      preferences: consentPreferences,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem('cookie_consent', JSON.stringify(consentData));
    setShowModal(false);
    toast.success('Your preferences have been saved!');
  };

  const handleAcceptAll = () => {
    saveConsent({
      necessary: true,
      analytics: true,
      marketing: true,
    });
  };

  const handleSavePreferences = () => {
    saveConsent({
      necessary: true,
      ...preferences,
    });
  };

  // If the modal shouldn't be shown, render nothing. This "un-traps" the user.
  if (!showModal) {
    return null;
  }

  return (
    // Backdrop with blur effect
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6 text-gray-700"
      >
        {!showSettings ? (
          // --- MAIN VIEW ---
          <div>
            <h2 className="text-xl font-bold text-gray-800">Your Privacy Matters</h2>
            <p className="mt-2 text-sm leading-relaxed">
              We use cookies to enhance your experience, analyze site traffic, and for marketing purposes. By clicking "Accept All", you agree to our use of all cookies. You can also manage your preferences. Learn more in our{' '}
              <Link to="/info/cookies" className="text-primary underline">Cookie Policy</Link>.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAcceptAll}
                className="w-full px-6 py-2.5 bg-primary hover:bg-primary-dull text-white font-semibold rounded-lg transition-all"
              >
                Accept All
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className="w-full px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition-all"
              >
                Manage Preferences
              </button>
            </div>
          </div>
        ) : (
          // --- SETTINGS VIEW ---
          <div>
            <h3 className="text-lg font-bold text-gray-800">Customize Your Cookie Settings</h3>
            <p className="text-sm mt-1">You can enable or disable different types of cookies below.</p>
            
            <div className="mt-4 space-y-4">
              {/* Necessary Cookies (Always On) */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <label htmlFor="necessary" className="font-medium text-gray-800">Necessary Cookies</label>
                <div className="relative inline-flex items-center cursor-not-allowed">
                  <input type="checkbox" id="necessary" className="sr-only" checked disabled />
                  <div className="w-10 h-4 bg-gray-200 rounded-full shadow-inner"></div>
                  <div className="dot absolute w-6 h-6 bg-gray-400 rounded-full shadow -left-1 -top-1 transition"></div>
                </div>
              </div>

              {/* Analytics Cookies */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <label htmlFor="analytics" className="font-medium text-gray-800">Analytics Cookies</label>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="analytics" className="sr-only" checked={preferences.analytics} onChange={() => handlePreferenceChange('analytics')} />
                  <div className="w-10 h-4 bg-gray-200 rounded-full shadow-inner"></div>
                  <div className="dot absolute w-6 h-6 bg-white rounded-full shadow -left-1 -top-1 transition"></div>
                </div>
              </div>

              {/* Marketing Cookies */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <label htmlFor="marketing" className="font-medium text-gray-800">Marketing Cookies</label>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" id="marketing" className="sr-only" checked={preferences.marketing} onChange={() => handlePreferenceChange('marketing')} />
                  <div className="w-10 h-4 bg-gray-200 rounded-full shadow-inner"></div>
                  <div className="dot absolute w-6 h-6 bg-white rounded-full shadow -left-1 -top-1 transition"></div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleSavePreferences}
                className="w-full px-6 py-2.5 bg-primary hover:bg-primary-dull text-white font-semibold rounded-lg transition-all"
              >
                Save My Preferences
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default CookieConsentModal;