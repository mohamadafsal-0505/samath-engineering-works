import React, { useEffect, useState } from 'react';
import { Phone, MapPin, Languages } from 'lucide-react';

export default function TopBar() {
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
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-2">
        {/* Left: Contact & Location */}
        <div className="flex min-w-0 items-center space-x-2 sm:space-x-4">
          <a
            href="tel:9047615098"
            className="flex items-center space-x-1.5 hover:text-[#F5B942] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#F5B942]" />
            <span className="font-semibold text-white tracking-wide">9047615098</span>
          </a>

          <span className="hidden xs:block text-zinc-600">|</span>

          <div className="hidden sm:flex items-center space-x-1.5 text-zinc-300">
            <MapPin className="w-3.5 h-3.5 text-[#F5B942]" />
            <span className="font-medium tracking-wide"><a href="https://maps.app.goo.gl/431dZuzW1LLNnAJk8" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5B942]">Kailashanadhar koil - South side - 621 704</a></span>
          </div>
        </div>

        {/* Center/Right: Brand Tagline */}
        <div className="hidden md:flex items-center text-xs font-serif italic text-[#F5B942]/90 tracking-wide">
          Your Trusted Partner for Professional Tools &amp; Repair Solutions
        </div>

        {/* Rightmost: Language */}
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

        </div>
      </div>
    </div>
  );
}
