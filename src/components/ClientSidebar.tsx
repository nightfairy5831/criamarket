'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  HomeIcon,
  DumbbellIcon,
  ChartIcon,
  VideoIcon,
  CalendarIcon,
  MenuIcon,
  CloseIcon,
  ArrowLeftIcon,
  LogOutIcon,
} from './icons/Icons'

const navLinks = [
  { label: 'Dashboard', href: '/client', icon: HomeIcon },
  { label: 'Training Plans', href: '/client/training', icon: DumbbellIcon },
  { label: 'My Progress', href: '/client/progress', icon: ChartIcon },
  { label: 'Content & Videos', href: '/client/content', icon: VideoIcon },
  { label: 'Calendar', href: '/client/calendar', icon: CalendarIcon },
]

export default function ClientSidebar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const sidebarContent = (
    <div className="flex flex-col h-full font-poppins">
      {/* Logo */}
      <div className="px-6 pt-8 pb-6">
        <span className="text-2xl font-bold gradient-text">FitPro</span>
        <p className="text-xs text-gray-400 mt-0.5 font-medium tracking-wide">Client Portal</p>
      </div>

      {/* User profile */}
      <div className="px-4 pb-6">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-primary-800/40">
          <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 overflow-hidden">
            <img
              src="https://ui-avatars.com/api/?name=Joao+Silva&background=1e3ced&color=fff&size=40"
              alt="João Silva"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">João Silva</p>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-accent-500/20 text-accent-400">
              Premium
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navLinks.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === '/client' ? pathname === '/client' : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={isActive ? 'sidebar-link-active' : 'sidebar-link'}
              onClick={() => setMobileOpen(false)}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">{label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-4 pb-8 pt-4 space-y-1 border-t border-primary-800/60 mt-4">
        <Link
          href="/"
          className="sidebar-link"
          onClick={() => setMobileOpen(false)}
        >
          <ArrowLeftIcon className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">Back to Home</span>
        </Link>
        <button
          type="button"
          className="sidebar-link w-full text-left"
          onClick={() => {
            setMobileOpen(false)
            // logout logic goes here
          }}
        >
          <LogOutIcon className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-64 min-h-screen bg-primary-900 text-white flex-shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 h-14 bg-primary-900 text-white shadow-lg font-poppins">
        <button
          type="button"
          aria-label="Open sidebar"
          onClick={() => setMobileOpen(true)}
          className="p-1.5 rounded-lg hover:bg-primary-800/60 transition-colors"
        >
          <MenuIcon className="w-6 h-6" />
        </button>
        <span className="text-lg font-bold gradient-text">FitPro</span>
        <div className="w-9" aria-hidden="true" />
      </div>

      {/* Mobile overlay backdrop */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile sidebar drawer */}
      <aside
        className={`md:hidden fixed top-0 left-0 z-50 w-72 h-full bg-primary-900 text-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-primary-800/60 transition-colors text-gray-400 hover:text-white"
        >
          <CloseIcon className="w-5 h-5" />
        </button>
        {sidebarContent}
      </aside>
    </>
  )
}
