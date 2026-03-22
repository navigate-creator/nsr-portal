import React, { useState, useEffect, Suspense } from 'react';
import { ShieldCheck, Zap, Target, BarChart3, Camera, UploadCloud, CheckCircle2, ArrowRight, Menu, X, Phone, Mail, Database, Lock, Clock, ShieldAlert, GraduationCap, Scale, Activity, Server, FileSearch, Share2, HardDrive, FileText, TrendingUp, Layout, Award, Loader2, ChevronRight, Search, ClipboardCheck } from 'lucide-react';

const Container = ({ children, className = "" }) => (
  <div className={`max-w-7xl mx-auto px-6 ${className}`}>{children}</div>
);

const App = () => {
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans">
      {/* NAVIGATION */}
      <nav className="border-b border-slate-800 bg-[#020617]/80 backdrop-blur-md sticky top-0 z-50">
        <Container className="h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="text-slate-950" size={24} />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tighter text-white uppercase">NSR Strategic Desk</span>
            </div>
          </div>
          <div className="hidden md:flex gap-8 text-[10px] font-black uppercase tracking-[0.2em]">
            {['services', 'tech', 'compliance', 'about'].map(id => (
              <button key={id} onClick={() => setActivePage(id)} className={`${activePage === id ? 'text-emerald-500' : 'text-slate-400'}`}>{id}</button>
            ))}
          </div>
        </Container>
      </nav>

      {/* HERO SECTION */}
      <main className="py-20">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-6xl font-black italic tracking-tighter text-white mb-6 uppercase">
              Outsourced FNOL & <br/>
              <span className="text-emerald-500">Claim File Prep.</span>
            </h1>
            <p className="text-xl text-slate-400 mb-10 leading-relaxed">
              NSR provides a high-integrity front-end for insurers and MGAs. 
              We deliver adjuster-ready files with 65-point documentation accuracy.
            </p>
            <div className="flex gap-4">
              <button className="bg-emerald-500 text-slate-950 px-8 py-4 font-black uppercase tracking-widest hover:bg-emerald-400 transition-all">Request Ops Review</button>
            </div>
          </div>
        </Container>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-12 bg-slate-950/50">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-sm text-slate-500">
            <div>
              <h4 className="font-bold text-white uppercase tracking-widest mb-4">Duty Desk</h4>
              <p>claimsdesk@nsrclaim.com</p>
              <p>fnol@nsrclaim.com</p>
            </div>
            <div>
              <h4 className="font-bold text-white uppercase tracking-widest mb-4">Infrastructure</h4>
              <p>PIPEDA Privacy Standard</p>
              <p>AES-256 Bit Security</p>
            </div>
            <div>
              <p>© 2026 NSR Strategic Desk Canada</p>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
};

export default App;
