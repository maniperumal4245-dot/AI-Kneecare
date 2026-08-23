import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import {
  Search,
  Bell,
  User,
  Menu,
  ChevronDown,
  Sparkles,
  Shield,
  Activity,
  CheckCircle2,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export const TopNavbar: React.FC = () => {
  const {
    currentUser,
    setUserRole,
    cases,
    activeCase,
    setActiveCaseById,
    setCurrentView,
    toggleSidebar,
    triggerOneClickDemo,
    notificationMessage
  } = useKneeCare();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const filteredCases = cases.filter(
    (c) =>
      c.patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.patient.mrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const notificationsList = [
    {
      id: 'n1',
      title: 'AI Analysis Complete',
      desc: 'Case CASE-8942 (Eleanor Vance) segmentation ready for review.',
      time: '10m ago',
      unread: true
    },
    {
      id: 'n2',
      title: 'Implant Match Confidence High',
      desc: 'Candidate Persona Size 7 achieved 94% dimensional fit score.',
      time: '45m ago',
      unread: true
    },
    {
      id: 'n3',
      title: 'Doctor Signature Required',
      desc: 'Surgical templating dossier awaiting review verification.',
      time: '2h ago',
      unread: false
    }
  ];

  return (
    <header
      id="top-navbar"
      className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 px-4 md:px-6 flex items-center justify-between shadow-2xs"
    >
      {/* Left: Mobile trigger & Greeting */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 lg:hidden cursor-pointer"
          id="mobile-menu-trigger"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:block">
          <div className="flex items-center gap-2">
            <h2 className="text-sm md:text-base font-bold text-slate-800 tracking-tight">
              Good afternoon, {currentUser.name.split(',')[0]}
            </h2>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              <Shield className="w-3 h-3 text-blue-600" />
              {currentUser.role} Portal
            </span>
          </div>
          <p className="text-[11px] text-slate-500 truncate max-w-xs md:max-w-md">
            {currentUser.hospital} • {currentUser.department}
          </p>
        </div>
      </div>

      {/* Global Toast Notification */}
      {notificationMessage && (
        <div
          id="global-toast"
          className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-blue-900 text-white text-xs rounded-full shadow-lg border border-blue-700 animate-in fade-in slide-in-from-top-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-spin" />
          <span>{notificationMessage}</span>
        </div>
      )}

      {/* Right: Search, Patient Selector, Notifications, Profile */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Search Bar */}
        <div className="relative">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-2.5 pointer-events-none" />
            <input
              id="global-patient-search-input"
              type="text"
              placeholder="Search patient, MRN, case ID..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
              className="w-36 sm:w-56 md:w-64 pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 placeholder-slate-400"
            />
          </div>

          {/* Search Dropdown */}
          {showSearchDropdown && searchQuery && (
            <div
              id="search-results-dropdown"
              className="absolute top-full right-0 mt-1.5 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-2 space-y-1 animate-in fade-in"
            >
              <div className="flex items-center justify-between px-2 py-1 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100">
                <span>Matching Clinical Cases</span>
                <button
                  onClick={() => setShowSearchDropdown(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  Close
                </button>
              </div>
              {filteredCases.length > 0 ? (
                filteredCases.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setActiveCaseById(c.id);
                      setShowSearchDropdown(false);
                      setSearchQuery('');
                      setCurrentView('ai-analysis');
                    }}
                    className="w-full text-left p-2 rounded-lg hover:bg-slate-50 flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-semibold text-slate-900">{c.patient.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {c.patient.mrn} • {c.patient.kneeSide} Knee ({c.patient.scanModality})
                      </p>
                    </div>
                    <StatusBadge status={c.patient.status} size="sm" />
                  </button>
                ))
              ) : (
                <div className="p-3 text-center text-xs text-slate-500">
                  No matching patients found.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Demo Scan Button */}
        <button
          id="navbar-demo-scan-btn"
          onClick={triggerOneClickDemo}
          className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Demo Scan</span>
        </button>

        {/* Active Patient Switcher */}
        <div className="hidden lg:flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg">
          <Activity className="w-3.5 h-3.5 text-blue-600" />
          <span className="text-xs font-medium text-slate-700">Case:</span>
          <select
            id="navbar-active-case-select"
            value={activeCase?.id || ''}
            onChange={(e) => setActiveCaseById(e.target.value)}
            className="bg-transparent text-xs font-semibold text-slate-900 focus:outline-none cursor-pointer"
          >
            {cases.map((c) => (
              <option key={c.id} value={c.id}>
                {c.patient.name} ({c.id})
              </option>
            ))}
          </select>
        </div>

        {/* Notifications Icon */}
        <div className="relative">
          <button
            id="navbar-notifications-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 relative cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-cyan-500 absolute top-1.5 right-1.5 ring-2 ring-white animate-pulse" />
          </button>

          {showNotifications && (
            <div
              id="notifications-popover"
              className="absolute top-full right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-3 space-y-2 animate-in fade-in"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-900">Clinical Alerts</span>
                <span className="text-[10px] text-blue-600 font-semibold cursor-pointer">
                  Mark all read
                </span>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {notificationsList.map((n) => (
                  <div
                    key={n.id}
                    className={`p-2 rounded-lg text-xs border ${
                      n.unread ? 'bg-blue-50/60 border-blue-100' : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-semibold text-slate-900">{n.title}</span>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                    <p className="text-slate-600 text-[11px] leading-tight">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            id="navbar-user-profile-btn"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200"
            />
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden sm:block" />
          </button>

          {showProfileMenu && (
            <div
              id="profile-dropdown-menu"
              className="absolute top-full right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-2 space-y-1 animate-in fade-in"
            >
              <div className="p-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                <p className="text-[10px] text-blue-600 font-semibold mt-0.5">{currentUser.department}</p>
              </div>

              <div className="py-1">
                <p className="px-2 text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Switch Active Role:
                </p>
                {(['Doctor', 'Researcher', 'Admin'] as const).map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      setUserRole(role);
                      setShowProfileMenu(false);
                    }}
                    className={`w-full text-left px-2 py-1.5 rounded-md text-xs flex items-center justify-between ${
                      currentUser.role === role
                        ? 'bg-blue-50 text-blue-700 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{role}</span>
                    {currentUser.role === role && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    )}
                  </button>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-1">
                <button
                  onClick={() => {
                    setCurrentView('settings');
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded-md text-xs text-slate-700 hover:bg-slate-50"
                >
                  System & Model Settings
                </button>
                <button
                  onClick={() => {
                    setCurrentView('login');
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded-md text-xs text-rose-600 hover:bg-rose-50 font-medium"
                >
                  Sign Out / Switch Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
