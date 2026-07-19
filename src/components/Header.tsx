import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Search,
  Sun,
  Moon,
  ChevronDown,
  Building,
  UserCheck,
  ShieldAlert,
  Phone,
  FileText,
  HelpCircle,
  LogIn,
  BookOpen,
  Award,
  Image as ImageIcon,
  Bell
} from "lucide-react";

interface HeaderProps {
  activePage: string;
  setActivePage: (page: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onSearchOpen: () => void;
  onLoginClick: () => void;
  isAdmin: boolean;
  onLogout: () => void;
}

export default function Header({
  activePage,
  setActivePage,
  darkMode,
  setDarkMode,
  onSearchOpen,
  onLoginClick,
  isAdmin,
  onLogout
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Monitor scroll to apply glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const navigateTo = (page: string) => {
    setActivePage(page);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems = [
    { name: "Home", page: "home" },
    {
      name: "Profil",
      dropdown: [
        { name: "Tentang LSP", page: "profil-tentang", icon: Building },
        { name: "Visi & Misi", page: "profil-visimisi", icon: BookOpen },
        { name: "Organisasi & Pengurus", page: "profil-organisasi", icon: UserCheck },
        { name: "Asesor & TUK", page: "profil-asesor-tuk", icon: Award },
        { name: "Kode Etik & Maklumat", page: "profil-legal", icon: ShieldAlert },
        { name: "Kontak Kami", page: "kontak", icon: Phone }
      ]
    },
    { name: "Skema Sertifikasi", page: "sertifikasi" },
    { name: "Jadwal", page: "jadwal" },
    { name: "Berita", page: "berita" },
    { name: "Pengumuman Lulus", page: "pengumuman" },
    {
      name: "Layanan",
      dropdown: [
        { name: "Pendaftaran Sertifikasi", page: "pendaftaran", icon: FileText },
        { name: "Pengambilan Sertifikat", page: "pengambilan", icon: Award },
        { name: "Verifikasi Sertifikat", page: "verifikasi", icon: UserCheck },
        { name: "Download Dokumen", page: "download", icon: FileText },
        { name: "Galeri Kegiatan", page: "galeri", icon: ImageIcon },
        { name: "FAQ", page: "faq", icon: HelpCircle }
      ]
    }
  ];

  return (
    <header
      id="main-header"
      className="fixed top-0 left-0 w-full z-40 transition-all duration-300 h-[72px] flex items-center bg-slate-950/95 border-b border-slate-900/50 shadow-sm backdrop-blur-md text-white"
    >
      <div className="custom-container relative">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <div
            id="header-brand"
            className="flex items-center gap-3 cursor-pointer group py-2"
            onClick={() => navigateTo("home")}
          >
            <div className="w-10 h-10 bg-ipb-blue-600 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0 shadow-sm shadow-ipb-blue-600/20">
              IPB
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xs sm:text-sm tracking-tight leading-none text-white group-hover:text-white/90 transition-colors">LSP VOKASI IPB</span>
              <span className="text-[9px] sm:text-[10px] text-white/70 font-semibold tracking-wider uppercase mt-1">Institut Pertanian Bogor</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => {
              if (item.dropdown) {
                const isActive = item.dropdown.some((d) => activePage === d.page);
                return (
                  <div key={item.name} className="relative group">
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className={`px-3 py-2.5 text-[13px] font-semibold flex items-center gap-1 transition-all rounded-lg cursor-pointer ${
                        isActive
                          ? "text-white bg-white/10"
                          : "text-white/90 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {item.name}
                      <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform" />
                    </button>
                    {/* Dropdown Menu */}
                    <div className="absolute left-0 mt-1.5 w-64 bg-slate-950 border border-slate-800 rounded-2xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                      {item.dropdown.map((subItem) => {
                        const Icon = subItem.icon;
                        return (
                          <button
                            key={subItem.name}
                            onClick={() => navigateTo(subItem.page)}
                            className={`w-full text-left px-4 py-3 text-xs flex items-center gap-3 transition-colors hover:bg-white/10 cursor-pointer ${
                              activePage === subItem.page
                                ? "text-white font-bold bg-white/10"
                                : "text-white/90"
                            }`}
                          >
                            <Icon className="w-4 h-4 text-white/80" />
                            {subItem.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              const isActive = activePage === item.page;
              return (
                <button
                  key={item.name}
                  onClick={() => navigateTo(item.page!)}
                  className={`px-3.5 py-2.5 text-[13px] font-semibold transition-all rounded-lg cursor-pointer ${
                    isActive
                      ? "text-white bg-white/10"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </nav>

          {/* Action Tools */}
          <div id="header-tools" className="flex items-center gap-2">
            
            {/* Global Search Button */}
            <button
              id="search-btn"
              onClick={onSearchOpen}
              title="Search"
              className="w-11 h-11 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Theme Toggle Button */}
            <button
              id="theme-btn"
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? "Light Mode" : "Dark Mode"}
              className="w-11 h-11 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-white" />}
            </button>

            {/* Login / Admin CMS Button */}
            {isAdmin ? (
              <div className="flex items-center gap-3">
                {/* Notification Bell */}
                <button className="relative w-11 h-11 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-3 right-3 w-2 h-2 bg-ipb-blue-650 rounded-full ring-2 ring-white" />
                </button>
                
                {/* User Profile Avatar */}
                <div className="flex items-center gap-2 pl-2 border-l border-slate-800/80">
                  <div className="w-8 h-8 rounded-full bg-ipb-blue-600 text-white flex items-center justify-center font-bold text-xs uppercase shadow-sm">
                    A
                  </div>
                  <span className="hidden md:inline text-xs font-bold text-white">Admin</span>
                </div>

                <button
                  onClick={onLogout}
                  className="px-3.5 py-2 bg-rose-600 text-white hover:bg-rose-500 text-xs font-bold rounded-xl transition-all cursor-pointer min-h-[38px] flex items-center justify-center"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                id="login-btn"
                onClick={onLoginClick}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-ipb-blue-600 hover:bg-ipb-blue-500 text-white text-xs font-bold rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer min-h-[44px]"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Admin Login</span>
              </button>
            )}

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-11 h-11 flex items-center justify-center text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div id="mobile-drawer" className="fixed top-[72px] left-0 w-full bg-slate-950 border-b border-slate-900/70 shadow-xl overflow-y-auto max-h-[calc(100vh-72px)] py-6 px-6 animate-fade-in z-50">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              if (item.dropdown) {
                const isOpen = activeDropdown === item.name;
                return (
                  <div key={item.name} className="flex flex-col">
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className="w-full text-left py-3 text-base font-semibold text-white flex items-center justify-between min-h-[44px] hover:text-white/90 hover:bg-white/10 rounded-xl transition-colors"
                    >
                      {item.name}
                      <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="pl-4 border-l border-slate-800/80 flex flex-col gap-1 my-1">
                        {item.dropdown.map((subItem) => (
                          <button
                            key={subItem.name}
                            onClick={() => navigateTo(subItem.page)}
                            className={`w-full text-left py-2.5 text-sm transition-colors min-h-[44px] ${
                              activePage === subItem.page
                                ? "text-white font-bold bg-white/10 rounded-xl"
                                : "text-white/90 hover:text-white hover:bg-white/10 rounded-xl"
                            }`}
                          >
                            {subItem.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.name}
                  onClick={() => navigateTo(item.page!)}
                  className={`w-full text-left py-3 text-base font-semibold transition-colors min-h-[44px] ${
                    activePage === item.page
                      ? "text-white font-bold bg-white/10 rounded-xl"
                      : "text-white/90 hover:text-white hover:bg-white/10 rounded-xl"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
            
            {/* Extra direct links for mobiles */}
            {!isAdmin && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onLoginClick();
                }}
                className="w-full text-center mt-4 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl text-sm min-h-[44px] cursor-pointer transition-colors"
              >
                Administrator Area
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
