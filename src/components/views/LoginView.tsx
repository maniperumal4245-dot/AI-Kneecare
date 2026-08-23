import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { UserRole } from '../../types';
import {
  Activity,
  Shield,
  Sparkles,
  Lock,
  User,
  CheckCircle2,
  ArrowRight,
  Stethoscope,
  BookOpen,
  Settings
} from 'lucide-react';

export const LoginView: React.FC = () => {
  const { setCurrentView, setUserRole, currentUser, triggerOneClickDemo } = useKneeCare();

  const [selectedRole, setSelectedRole] = useState<UserRole>('Doctor');
  const [email, setEmail] = useState('a.ross@ortho-medical.org');
  const [password, setPassword] = useState('••••••••••••');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setUserRole(selectedRole);
    setCurrentView('dashboard');
  };

  const handleDemoMode = () => {
    setUserRole('Doctor');
    triggerOneClickDemo();
  };

  return (
    <div id="login-view-root" className="min-h-screen bg-[#F6F9FC] flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 min-h-[620px]">
        {/* Left Side: Branding & Medical AI Graphic */}
        <div className="lg:col-span-6 bg-[#0B1F3A] p-8 lg:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-600/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Top Logo */}
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-white tracking-tight">AI-KneeCare</span>
              <p className="text-xs text-cyan-300">Clinical Decision-Support Suite</p>
            </div>
          </div>

          {/* Center Graphic Feature */}
          <div className="my-8 relative z-10 space-y-4">
            <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-5 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span className="font-bold text-cyan-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  KNEE IMAGING NEURAL ENGINE
                </span>
                <span className="font-mono text-slate-400">v2.4 BUILD</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Automated multi-compartment segmentation, sub-millimeter anatomical calipers, and patient-specific implant matching in under 5 seconds.
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">DICOM Support</span>
                  <span className="font-bold text-white">MRI, CT & X-Ray</span>
                </div>
                <div className="bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Implant Library</span>
                  <span className="font-bold text-cyan-300">4 Top Systems</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Security Assurance */}
          <div className="relative z-10 flex items-center gap-2 text-xs text-slate-400 pt-4 border-t border-slate-800">
            <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Encrypted PACS integration with audit logging</span>
          </div>
        </div>

        {/* Right Side: Authentication Form & Role Selector */}
        <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Sign in to Clinical Portal
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Access patient imaging, OA quantitative metrics and 3D templating.
              </p>
            </div>

            <form onSubmit={handleSignIn} className="space-y-4">
              {/* Role Selection Tabs */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                  Select User Role:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { role: 'Doctor', icon: Stethoscope, desc: 'Surgeon / MD' },
                      { role: 'Researcher', icon: BookOpen, desc: 'Biomechanics' },
                      { role: 'Admin', icon: Settings, desc: 'PACS Manager' }
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon;
                    const isSelected = selectedRole === item.role;
                    return (
                      <button
                        key={item.role}
                        type="button"
                        id={`btn-select-role-${item.role.toLowerCase()}`}
                        onClick={() => setSelectedRole(item.role)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-xs font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className={`w-4 h-4 mb-1 ${isSelected ? 'text-blue-600' : 'text-slate-500'}`} />
                        <p className="text-xs leading-tight">{item.role}</p>
                        <p className="text-[10px] text-slate-400 font-normal">{item.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Email or Clinical ID</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    id="input-login-email"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-semibold text-slate-700">Password</label>
                  <span className="text-blue-600 hover:underline cursor-pointer">Forgot?</span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    id="input-login-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Primary Sign In Button */}
              <button
                id="btn-login-submit"
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Sign In as {selectedRole}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-200" />
              <span className="flex-shrink mx-3 text-[11px] text-slate-400 uppercase font-semibold">
                Or Instant Preview
              </span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            {/* Instant Demo Mode Button */}
            <button
              id="btn-login-demo-mode"
              type="button"
              onClick={handleDemoMode}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-cyan-200" />
              <span>Explore Instant Demo Mode</span>
            </button>
          </div>

          {/* Decision support note */}
          <div className="pt-4 mt-6 border-t border-slate-100 text-center text-[11px] text-slate-400">
            Prototype clinical decision-support system. For research & demonstration purposes.
          </div>
        </div>
      </div>
    </div>
  );
};
