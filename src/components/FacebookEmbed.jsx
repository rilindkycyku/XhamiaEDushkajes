// components/FacebookEmbed.jsx
import siteConfig from "../data/site.json";
import useConsentAccepted from "../hooks/useConsentAccepted";
import { BiCookie } from "react-icons/bi";
import { useEffect, useRef, useState } from "react";

export default function FacebookEmbed() {
  const consentAccepted = useConsentAccepted();
  const faqja = siteConfig.socials?.facebook?.trim();

  // Plugin-i i Facebook-ut vizaton me gjerësinë e dhënë në URL (180–500px) dhe nuk përshtatet vetë.
  // Me 500 fiks, në celular përmbajtja pritej djathtas dhe lëvizte anash brenda kutisë,
  // prandaj matim kutinë dhe i japim gjerësinë e saj të vërtetë.
  const kutiaRef = useRef(null);
  const [masa, setMasa] = useState(null);

  useEffect(() => {
    const el = kutiaRef.current;
    if (!el) return;
    const mat = () => {
      const w = Math.max(180, Math.min(500, Math.floor(el.clientWidth / 10) * 10));
      const h = Math.floor(el.clientHeight);
      setMasa((m) => (m && m.w === w && m.h === h ? m : { w, h }));
    };
    mat();
    const ro = new ResizeObserver(mat);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (!faqja) return null;

  const src = masa
    ? `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
        faqja
      )}&tabs=timeline&width=${masa.w}&height=${masa.h}&small_header=${masa.w < 340}&adapt_container_width=true&hide_cover=false&show_facepile=false&appId`
    : null;

  const acceptCookies = () => {
    const value = { accepted: true, date: new Date().toISOString() };
    localStorage.setItem('cookie-consent', JSON.stringify(value));
    window.dispatchEvent(new Event('cookie-consent-changed'));
  };

  return (
    <div className="mt-4 w-full">
      <div className="flex justify-center">
        <div ref={kutiaRef} className="relative w-full max-w-[500px] min-h-[500px] h-[620px] sm:h-[800px] rounded-2xl md:rounded-[2rem] overflow-hidden bg-white shadow-xl">
          
          {!consentAccepted ? (
            <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-6 sm:p-8 text-center bg-slate-50 border border-slate-200/60 z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-5 sm:mb-6">
                 <BiCookie className="text-3xl sm:text-4xl text-blue-500 animate-bounce" />
              </div>
              <h3 className="text-slate-900 font-bold text-lg sm:text-xl mb-2 sm:mb-3">Postimet nga Facebook</h3>
              <p className="text-slate-500 text-xs sm:text-sm mb-6 sm:mb-8 leading-relaxed">
                Për të shfaqur postimet tona nga Facebook drejtpërdrejt në këtë faqe, ju lutemi pranoni përdorimin e cookie-ve sipas rregullave të privatësisë.
              </p>
              <button 
                onClick={acceptCookies}
                className="px-6 sm:px-8 py-3 sm:py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-105 active:scale-95 w-full uppercase tracking-wider text-sm"
              >
                Prano dhe Shiko
              </button>
            </div>
          ) : src && (
            <iframe
              key={src}
              title="Faqja në Facebook"
              src={src}
              className="absolute inset-0 w-full h-full border-0"
              scrolling="no"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              loading="lazy"
            />
          )}

        </div>
      </div>
    </div>
  );
}