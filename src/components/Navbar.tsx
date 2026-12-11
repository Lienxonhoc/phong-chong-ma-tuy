import React, { useState } from 'react';
import {
  BookOpen,
  Film,
  HelpCircle,
  Home,
  Menu,
  Scale,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Trang chủ', icon: Home },
  { id: 'legal', label: 'Văn bản pháp luật', icon: Scale },
  { id: 'comics', label: 'Truyện tranh', icon: BookOpen },
  { id: 'videos', label: 'Phim hoạt hình', icon: Film },
  { id: 'quiz', label: 'Trắc nghiệm', icon: HelpCircle },
  { id: 'admin', label: 'Quản trị', icon: Settings },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-blue-100/80 bg-white/95 backdrop-blur-md">
      {/* Top civic info bar */}
      <div className="bg-gradient-to-r from-[#0B4F8C] via-[#1363B0] to-[#0E9F6E] px-4 py-1.5 text-xs text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <span className="font-medium tracking-wide">
            Cổng Giáo dục & Tuyên truyền Phòng, Chống Ma Túy Cộng Đồng
          </span>
          <div className="flex items-center gap-4 font-semibold">
            <a href="tel:111" className="hover:underline">
              Tổng đài Bảo vệ Trẻ em: 111
            </a>
            <span className="opacity-50">|</span>
            <a href="tel:113" className="hover:underline">
              Cảnh sát khẩn cấp: 113
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleClick('home')}
          className="group flex shrink-0 items-center gap-3 text-left focus:outline-none cursor-pointer"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B4F8C] to-[#0E9F6E] text-white shadow-md shadow-blue-900/15 transition-transform group-hover:scale-105">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <div className="whitespace-nowrap text-sm font-extrabold leading-tight tracking-tight text-[#0B4F8C] sm:text-base">
              VÌ CỘNG ĐỒNG KHÔNG MA TÚY
            </div>
            <div className="whitespace-nowrap text-[11px] font-medium text-emerald-700">
              Giáo dục pháp luật • Kỹ năng phòng tránh
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            const isAdmin = item.id === 'admin';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
                  active
                    ? isAdmin
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-[#0B4F8C] text-white shadow-sm'
                    : isAdmin
                    ? 'border border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100'
                    : 'text-slate-700 hover:bg-blue-50 hover:text-[#0B4F8C]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile / Tablet menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-blue-50 xl:hidden cursor-pointer"
          aria-label="Mở menu điều hướng"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 shadow-lg xl:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleClick(item.id)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#0B4F8C] text-white'
                      : 'text-slate-700 hover:bg-blue-50 hover:text-[#0B4F8C]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
