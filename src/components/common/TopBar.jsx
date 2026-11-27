import React, { useEffect, useState } from 'react';
import { Phone, MapPin, Lock, ShieldCheck, Languages } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

export default function TopBar() {
  const { user, isAdmin } = useAuth();
  const { setIsAdminLoginOpen, setIsAdminDashboardOpen } = useStore();
  const [language, setLanguage] = useState(() => localStorage.getItem('samath-language') || 'en');

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (!window.google?.translate) return;

      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,ta',
          autoDisplay: false,
        },
        'google_translate_element'
      );
    };

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      document.body.appendChild(script);
    }
  }, []);

  const changeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    localStorage.setItem('samath-language', nextLanguage);

    if (nextLanguage === 'en') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    } else {
      document.cookie = 'googtrans=/en/ta; path=/;';
    }

    const translateSelect = document.querySelector('.goog-te-combo');
    if (translateSelect) {
      translateSelect.value = nextLanguage;
      translateSelect.dispatchEvent(new Event('change'));
      return;
    }

    window.location.reload();
  };

  return (
    <div className="bg-[#050505] text-[#D0D0D0] text-xs border-b border-[#222222] py-2 px-4 sm:px-6 lg:px-8">
      <div id="google_translate_element" className="hidden" />
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-2">
        {/* Left: Contact & Location */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <a
            href="tel:9047615098"
            className="flex items-center space-x-1.5 hover:text-[#F5B942] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#F5B942]" />
            <span className="font-semibold text-white tracking-wide">9047615098</span>
          </a>

          <span className="text-zinc-600">|</span>

          <div className="flex items-center space-x-1.5 text-zinc-300">
            <MapPin className="w-3.5 h-3.5 text-[#F5B942]" />
            <span className="font-medium tracking-wide"><a href="https://maps.app.goo.gl/431dZuzW1LLNnAJk8" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5B942]">Kailashanadhar koil - South side - 621 704</a></span>
          </div>
        </div>

        {/* Center/Right: Brand Tagline */}
        <div className="hidden md:flex items-center text-xs font-serif italic text-[#F5B942]/90 tracking-wide">
          Your Trusted Partner for Professional Tools &amp; Repair Solutions
        </div>

        {/* Rightmost: Language and Admin Access */}
        <div className="flex items-center space-x-2">
          <div
            className="flex items-center rounded-full border border-[#444444] bg-black/40 p-0.5"
            aria-label="Choose website language"
          >
            <Languages className="w-3.5 h-3.5 mx-1.5 text-[#F5B942]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => changeLanguage('en')}
              className={`px-2 py-0.5 rounded-full transition-all ${
                language === 'en'
                  ? 'bg-[#F5B942] text-black font-bold'
                  : 'text-zinc-300 hover:text-[#F5B942]'
              }`}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => changeLanguage('ta')}
              className={`px-2 py-0.5 rounded-full transition-all ${
                language === 'ta'
                  ? 'bg-[#F5B942] text-black font-bold'
                  : 'text-zinc-300 hover:text-[#F5B942]'
              }`}
              aria-pressed={language === 'ta'}
            >
              தமிழ்
            </button>
          </div>

          {isAdmin ? (
            <button
              onClick={() => setIsAdminDashboardOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-medium bg-[#F5B942]/15 text-[#F5B942] border border-[#F5B942]/40 hover:bg-[#F5B942]/25 transition-all shadow-sm"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </button>
          ) : (
            <button
              onClick={() => setIsAdminLoginOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-0.5 rounded-full text-[11px] font-medium text-zinc-300 border border-[#444444] hover:border-[#F5B942] hover:text-[#F5B942] transition-all bg-black/40"
            >
              <Lock className="w-3 h-3 text-[#F5B942]" />
              <span>Admin Login</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
