import {
  LayoutDashboard,
  Users,
  Image as ImageIcon,
  BookOpen,
  Calendar,
  FileText,
  Megaphone,
  Award,
  Download,
  HelpCircle,
  ShieldCheck,
  Building2,
  UsersRound,
  Layers,
  History,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Settings,
  MessageSquare,
  Handshake,
  Menu
} from "lucide-react";

interface SidebarAdminProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  collapsed: boolean;
  setCollapsed: (col: boolean) => void;
  onLogout: () => void;
}

export default function SidebarAdmin({
  activeTab,
  setActiveTab,
  collapsed,
  setCollapsed,
  onLogout
}: SidebarAdminProps) {
  
  const menuItems = [
    { id: "dashboard", label: "Dashboard Stats", icon: LayoutDashboard },
    { id: "profils", label: "Profil LSP", icon: Settings },
    { id: "pendaftarans", label: "Pendaftar", icon: Users },
    { id: "banners", label: "Slider Banner", icon: ImageIcon },
    { id: "skemas", label: "Skema Sertifikasi", icon: BookOpen },
    { id: "prodis", label: "Program Studi", icon: Layers },
    { id: "jadwals", label: "Jadwal Sertifikasi", icon: Calendar },
    { id: "beritas", label: "Berita & Artikel", icon: FileText },
    { id: "pengumumans", label: "Pengumuman Lulus", icon: Megaphone },
    { id: "sertifikats", label: "Ambil Sertifikat", icon: Award },
    { id: "downloads", label: "Download Dokumen", icon: Download },
    { id: "faqs", label: "FAQ Pertanyaan", icon: HelpCircle },
    { id: "galleries", label: "Galeri Foto/Video", icon: ImageIcon },
    { id: "pengurus", label: "Struktur Pengurus", icon: UsersRound },
    { id: "asesors", label: "Roster Asesor", icon: ShieldCheck },
    { id: "tuks", label: "Tempat Uji (TUK)", icon: Building2 },
    { id: "testimonials", label: "Kata Alumni & Asesi", icon: MessageSquare },
    { id: "partners", label: "Akreditasi & Integrasi", icon: Handshake },
    { id: "logs", label: "System Audit Logs", icon: History }
  ];

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {!collapsed && (
        <div 
          onClick={() => setCollapsed(true)}
          className="fixed inset-0 bg-slate-950/30 backdrop-blur-xs z-40 md:hidden transition-opacity"
        />
      )}

      {/* Floating Hamburger Toggle for Mobile when Collapsed */}
      {collapsed && (
        <button
          onClick={() => setCollapsed(false)}
          className="fixed bottom-6 left-6 z-40 p-3 bg-ipb-blue-600 hover:bg-ipb-blue-750 text-white rounded-full shadow-lg md:hidden hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
        >
          <Menu className="w-5.5 h-5.5" />
        </button>
      )}

      {/* Main Sidebar Wrapper */}
      <aside
        id="admin-sidebar"
        className={`bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-350 border-r border-slate-100 dark:border-slate-800 transition-all duration-300 flex flex-col justify-between fixed md:sticky top-0 bottom-0 left-0 h-screen z-50 md:z-30 ${
          collapsed 
            ? "w-16 -translate-x-16 md:translate-x-0" 
            : "w-[240px] translate-x-0"
        }`}
      >
        <div>
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20">
            {!collapsed && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-ipb-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-sm shadow-ipb-blue-500/10">
                  CMS
                </div>
                <div>
                  <h2 className="text-slate-900 dark:text-white text-sm font-bold leading-none">CMS Admin Panel</h2>
                  <span className="text-[10px] text-slate-400 font-semibold">LSP SV IPB</span>
                </div>
              </div>
            )}
            {collapsed && (
              <div className="w-8 h-8 bg-ipb-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs mx-auto shadow-sm shadow-ipb-blue-500/10">
                CMS
              </div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)] scrollbar-thin">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    // Auto close drawer on mobile after selection
                    if (window.innerWidth < 768) {
                      setCollapsed(true);
                    }
                  }}
                  title={collapsed ? item.label : ""}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-[10px] text-xs font-bold transition-all group relative cursor-pointer min-h-[38px] ${
                    isActive
                      ? "bg-ipb-blue-50 text-ipb-blue-600 dark:bg-ipb-blue-950/20 dark:text-ipb-blue-400"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-205"
                  }`}
                >
                  <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-ipb-blue-600 dark:text-ipb-blue-400" : "text-slate-400 group-hover:text-slate-650 dark:group-hover:text-slate-300"}`} />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                  {collapsed && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all whitespace-nowrap z-50 shadow-md">
                      {item.label}
                    </div>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Logout */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20">
          <button
            onClick={onLogout}
            title={collapsed ? "Logout" : ""}
            className="w-full flex items-center gap-3 px-3 py-2 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-350 rounded-[10px] text-xs font-bold transition-all group relative cursor-pointer min-h-[38px]"
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span>Logout</span>}
            {collapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-rose-600 text-white text-xs rounded opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all whitespace-nowrap z-50 shadow-md">
                Logout
              </div>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
