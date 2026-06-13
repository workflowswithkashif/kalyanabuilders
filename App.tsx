import React, { useState } from 'react';

// Contact numbers for the Site Office modal
const siteOfficeNumbers = [
  { display: "+923161222818", value: "923161222818" },
  { display: "+923361222818", value: "923361222818" },
];

// Link data based on the provided requirements
const links = [
  {
    label: "Facebook",
    url: "https://www.facebook.com/KalyanaBuilders.pk/",
    icon: (
      <img
        src="facebook-icon.png"
        alt="Facebook"
        className="w-full h-full object-contain p-1"
      />
    ),
    color: "#1877F2",
    isFullIcon: false
  },
  {
    label: "Youtube",
    url: "https://www.youtube.com/@kalyanabuildersanddevelopers",
    icon: (
      <img
        src="youtube-icon.png"
        alt="Youtube"
        className="w-full h-full object-contain p-1"
      />
    ),
    color: "#FF0000",
    isFullIcon: false
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/kalyanabuildersanddevelopers/?hl=en",
    icon: (
      <img
        src="instagram-icon.png"
        alt="Instagram"
        className="w-full h-full object-contain p-1"
      />
    ),
    color: "#E4405F",
    isFullIcon: false
  },
  {
    label: "Google Map",
    url: "https://maps.app.goo.gl/nPp5JXRVuqYojrtDA",
    icon: (
      <img
        src="google-maps-icon.png"
        alt="Google Map"
        className="w-full h-full object-contain p-1"
      />
    ),
    color: "#4285F4",
    isFullIcon: false
  },
  {
    label: "Project / Booking Queries Site Office",
    url: "#",
    icon: (
      <img
        src="whatsapp-icon.png"
        alt="WhatsApp"
        className="w-full h-full object-contain p-1"
      />
    ),
    color: "#25D366",
    isWhatsApp: true,
    showModal: true
  },
  {
    label: "Payment / Installment Queries Head Office",
    url: "https://api.whatsapp.com/send?phone=923175259262",
    icon: (
      <img
        src="whatsapp-icon.png"
        alt="WhatsApp"
        className="w-full h-full object-contain p-1"
      />
    ),
    color: "#25D366",
    isWhatsApp: true
  },
  {
    label: "Website",
    url: "https://kalyanabuilders.com/",
    icon: (
      <img
        src="website-icon.png"
        alt="Website"
        className="w-full h-full object-contain p-1"
      />
    ),
    color: "#ffffff",
    isFullIcon: false
  }
];

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-custom-gradient flex flex-col items-center justify-center py-10 px-6 sm:px-0 overflow-y-auto">
      {/* Logo & Header */}
      <div className="flex flex-col items-center mb-6">
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full flex items-center justify-center p-1 mb-2">
          {/* Main Profile Picture */}
          <img
            id="main-profile-picture"
            src="profile-picture.png"
            alt="Kalyana Logo"
            className="w-full h-full object-contain rounded-full"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://picsum.photos/200/200";
            }}
          />
        </div>
        <h1 className="text-[rgb(67,151,102)] text-4xl sm:text-5xl font-forte tracking-wide leading-tight mt-1 drop-shadow-sm select-none">
          Kalyana
        </h1>
        <p className="text-white text-base sm:text-lg font-balsamiq mt-1 opacity-90">
          Builders & Developers
        </p>
      </div>

      {/* Buttons List */}
      <div className="w-full max-w-[480px] flex flex-col gap-4">
        {links.map((link, index) => {
          const isModalTrigger = link.label.includes("Site Office");

          return (
            <a
              key={index}
              href={isModalTrigger ? "#" : link.url}
              onClick={isModalTrigger ? (e) => {
                e.preventDefault();
                setIsModalOpen(true);
              } : undefined}
              target={(link.url === "#" || isModalTrigger || (link.url && link.url.includes("whatsapp.com"))) ? undefined : "_blank"}
              rel={(link.url === "#" || isModalTrigger || (link.url && link.url.includes("whatsapp.com"))) ? undefined : "noopener noreferrer"}
              className="group w-full h-[56px] bg-white rounded-full flex items-center px-2 shadow-lg 
                         transition-all duration-300 ease-out 
                         hover:shadow-2xl hover:scale-[1.025] hover:-translate-y-0.5
                         active:scale-[0.97] overflow-hidden relative no-underline block cursor-pointer"
            >
              {/* Circular Icon Container (Mandatory) */}
              <div
                className={`flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center mr-3 transition-transform duration-300 group-hover:scale-110 bg-transparent ${link.isFullIcon ? "p-0 overflow-hidden" : ""}`}
              >
                {link.icon}
              </div>

              {/* Center Aligned Text */}
              <span className="absolute inset-0 flex items-center justify-center pointer-events-none text-[#1a1a1a] text-sm sm:text-base font-sans font-semibold tracking-tight px-14 text-center leading-tight transition-colors duration-300 group-hover:text-black">
                {link.label}
              </span>

              {/* Subtle Hover Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.02] transition-colors duration-300 pointer-events-none"></div>
            </a>
          );
        })}
      </div>

      {/* Contact Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-[400px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#25D366] p-6 text-center relative">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                <img src="whatsapp-icon.png" alt="WA" className="w-10 h-10 object-contain p-1" />
              </div>
              <h3 className="text-white text-xl font-bold">Contact Site Office</h3>
              <p className="text-white/90 text-sm mt-1">Select a number to start chatting</p>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-4">
              {siteOfficeNumbers.map((contact, idx) => (
                <a
                  key={idx}
                  href={`https://api.whatsapp.com/send?phone=${contact.value}`}
                  className="flex items-center justify-between p-5 bg-white rounded-2xl border border-gray-200 shadow-sm transition-all hover:shadow-md hover:border-[#25D366]/30 hover:bg-[#25D366]/[0.02] group"
                >
                  <div className="flex flex-col">
                    <span className="text-gray-900 text-lg font-bold tracking-tight">{contact.display}</span>
                  </div>
                  <div className="bg-[#25D366] p-2.5 rounded-full text-white shadow-sm transform group-hover:scale-110 group-active:scale-95 transition-all">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .012 5.403.01 12.039c0 2.12.553 4.189 1.604 6.037L0 24l6.105-1.602a11.834 11.834 0 005.937 1.598h.005c6.637 0 12.038-5.404 12.04-12.04a11.817 11.817 0 00-3.517-8.411z" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer text or copyright (optional, but adds to the look) */}
      <footer className="mt-12 text-white/50 text-xs font-sans tracking-widest uppercase">
        © 2026 Kalyana Builders & Developers
      </footer>
    </div>
  );
};

export default App;