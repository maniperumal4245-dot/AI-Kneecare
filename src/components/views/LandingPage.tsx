import React from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import {
  BrainCircuit,
  Activity,
  Layers,
  Ruler,
  Bone,
  Crosshair,
  Box,
  FileCheck,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Cpu,
  CheckCircle2,
  Lock,
  Stethoscope
} from 'lucide-react';
import { WorkflowStepper } from '../common/WorkflowStepper';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';

export const LandingPage: React.FC = () => {
  const { setCurrentView, triggerOneClickDemo } = useKneeCare();

  return (
    <div id="landing-page-root" className="min-h-screen bg-[#F6F9FC] text-slate-900 flex flex-col">
      {/* Top Public Header */}
      <header className="h-18 bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30 px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B1F3A] to-[#1769AA] flex items-center justify-center shadow-md shadow-blue-900/10">
            <Activity className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-[#0B1F3A] tracking-tight">AI-KneeCare</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-700 font-semibold border border-cyan-200">
                Decision-Support Prototype
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              AI-Assisted Osteoarthritis Assessment & Implant Planning
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentView('login')}
            className="text-xs font-semibold text-slate-700 hover:text-blue-600 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Clinical Login
          </button>
          <button
            id="btn-landing-top-demo"
            onClick={triggerOneClickDemo}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch Live Demo</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:py-20 px-6 lg:px-12 max-w-7xl mx-auto w-full">
        {/* Subtle background tech ambient gradients */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-100/50 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
              <span>Next-Gen Orthopaedic Imaging Intelligence</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0B1F3A] tracking-tight leading-[1.1]">
                AI-Powered <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-cyan-600">
                  Knee Analysis
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-700 tracking-tight">
                From Medical Imaging to Patient-Specific Planning
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              AI-KneeCare transforms suitable knee medical imaging into quantitative anatomical
              measurements, OA-related analysis and patient-specific implant planning support.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="btn-landing-start-analysis"
                onClick={() => setCurrentView('new-analysis')}
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/25 transition-all flex items-center gap-2 cursor-pointer hover:scale-102"
              >
                <span>Start Analysis</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="btn-landing-explore-workflow"
                onClick={() => setCurrentView('dashboard')}
                className="px-6 py-3.5 bg-white hover:bg-slate-50 text-[#0B1F3A] font-bold text-sm rounded-xl border border-slate-300 shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <Activity className="w-4 h-4 text-blue-600" />
                <span>Explore Workflow Dashboard</span>
              </button>
            </div>

            {/* Credibility Keypoints */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-200/80">
              <div>
                <p className="text-xl font-bold text-[#0B1F3A]">97.2%</p>
                <p className="text-xs text-slate-500 font-medium">Femur Segmentation</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#0B1F3A]">0.5 mm</p>
                <p className="text-xs text-slate-500 font-medium">Caliper Precision</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#0B1F3A]">Multi-System</p>
                <p className="text-xs text-slate-500 font-medium">Implant CAD Matching</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Medical Knee AI Visualizer */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#0B1F3A] p-5 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden group">
              {/* Top Bar of Graphic */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-mono text-cyan-300 font-bold">SEGMENTATION ACTIVE</span>
                </div>
                <span className="font-mono text-[11px] text-slate-400">CORONAL MRI • 120 kVp</span>
              </div>

              {/* Central Knee Graphic with AI Overlays */}
              <div className="relative my-4 rounded-xl overflow-hidden bg-slate-950 border border-slate-800/80 p-2 flex items-center justify-center">
                <svg className="w-full h-72" viewBox="0 0 360 300" fill="none">
                  {/* Bone Gradients */}
                  <defs>
                    <radialGradient id="femurHero" cx="50%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#94A3B8" />
                      <stop offset="70%" stopColor="#334155" />
                      <stop offset="100%" stopColor="#0F172A" />
                    </radialGradient>
                  </defs>

                  {/* Femur Contour */}
                  <path
                    d="M130,10 L130,60 C130,90 70,110 75,145 C80,170 120,178 150,170 C165,165 175,158 180,158 C185,158 195,165 210,170 C240,178 280,170 285,145 C290,110 230,90 230,60 L230,10 Z"
                    fill="url(#femurHero)"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                  />

                  {/* Tibia Contour */}
                  <path
                    d="M80,200 C80,185 170,183 180,192 C190,183 280,185 280,200 C280,225 230,240 225,290 L135,290 C130,240 80,225 80,200 Z"
                    fill="#1E293B"
                    stroke="#10B981"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                  />

                  {/* Meniscus AI Overlay */}
                  <path d="M82,175 L115,177 L100,189 Z" fill="#F59E0B" fillOpacity="0.8" stroke="#D97706" />
                  <path d="M278,175 L245,177 L260,189 Z" fill="#A855F7" fillOpacity="0.8" stroke="#7C3AED" />

                  {/* Measurement Caliper Line */}
                  <line x1="75" y1="145" x2="285" y2="145" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx="75" cy="145" r="4" fill="#0284C7" stroke="#FFF" strokeWidth="1" />
                  <circle cx="285" cy="145" r="4" fill="#0284C7" stroke="#FFF" strokeWidth="1" />
                  <rect x="130" y="132" width="100" height="22" rx="4" fill="#0B1F3A" stroke="#38BDF8" strokeWidth="1" />
                  <text x="180" y="147" fill="#38BDF8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    FW: 68.4 mm
                  </text>
                </svg>

                {/* Floating Telemetry Badges */}
                <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md border border-cyan-500/40 px-2.5 py-1 rounded-lg text-[10px] text-cyan-300 font-mono">
                  FEMUR: 97% CONF
                </div>
                <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md border border-emerald-500/40 px-2.5 py-1 rounded-lg text-[10px] text-emerald-300 font-mono">
                  TIBIA: 96% CONF
                </div>
              </div>

              {/* Implant Match Prediction Footer */}
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Top Implant Match</span>
                  <span className="font-bold text-white">Persona Size 7 Left/Right</span>
                </div>
                <div className="text-right">
                  <span className="text-base font-mono font-bold text-cyan-400">94%</span>
                  <span className="text-[10px] text-slate-400 block">Fit Index</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 9-Step Workflow Section */}
      <section className="py-12 bg-white border-y border-slate-200 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              End-to-End Clinical Intelligence
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Interactive 9-Step AI Workflow
            </h3>
            <p className="text-sm text-slate-600">
              Explore each stage of the AI pipeline from raw scan ingestion to surgical dossier generation.
            </p>
          </div>

          <WorkflowStepper />
        </div>
      </section>

      {/* Feature Value Matrix */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto w-full space-y-10">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            System Capabilities
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            Engineered for Precision & Clinical Trust
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <Layers className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Quantitative Segmentation</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Deep anatomical contouring isolates femoral condyles, tibial plateau, and meniscal horns with confidence metrics and sub-millimeter caliper lines.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-600">
              <Crosshair className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Multi-System Implant Matching</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Multi-parameter dimensional matching ranks sizes across leading total knee systems (NexGen, Triathlon, Attune, Persona) to reduce ML overhang risks.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Human-in-the-Loop Review</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Clinicians retain full authority to correct boundaries, adjust caliper points, review 3D virtual fittings, and sign audit trails before surgical templating.
            </p>
          </div>
        </div>

        {/* Safety Disclaimer Banner */}
        <SafetyDisclaimer variant="banner" />
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-[#0B1F3A] text-slate-400 text-xs py-8 px-6 lg:px-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-white">AI-KneeCare Platform</span>
            <span className="text-slate-500">• Hackathon & Research Prototype</span>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => setCurrentView('dashboard')} className="hover:text-white cursor-pointer">
              Dashboard
            </button>
            <button onClick={() => setCurrentView('login')} className="hover:text-white cursor-pointer">
              Clinical Portal
            </button>
            <button onClick={() => setCurrentView('settings')} className="hover:text-white cursor-pointer">
              System Settings
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
