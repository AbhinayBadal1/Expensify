// src/components/MobileHeader.jsx
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, TrendingUp, CheckCircle, Clock, X } from 'lucide-react';

function MobileNotificationOverlay({ onClose }) {
  const notifications = [
    { id: 1, icon: <CheckCircle size={16} className="text-[#4A7200]" />, title: 'Export complete', desc: 'Your data was exported successfully.', time: 'Just now', read: false },
    { id: 2, icon: <Clock size={16} className="text-orange-500" />, title: 'Budget alert', desc: 'Transportation is 107% of budget.', time: '2h ago', read: false },
    { id: 3, icon: <CheckCircle size={16} className="text-[#4A7200]" />, title: 'Transaction added', desc: 'Starbucks — $8.50 recorded.', time: 'Yesterday', read: true },
    { id: 4, icon: <CheckCircle size={16} className="text-[#4A7200]" />, title: 'Monthly summary', desc: 'May 2026 report is ready.', time: '3d ago', read: true },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-white animate-fade-in">
      <div className="flex items-center justify-between px-4 py-4 border-b border-border bg-surface">
        <h3 className="text-h4 font-bold text-text-primary">Notifications</h3>
        <button onClick={onClose} className="p-2 text-neutral"><X size={24} /></button>
      </div>
      <div className="flex-1 overflow-y-auto divide-y divide-border">
        {notifications.map(n => (
          <div key={n.id} className={`flex gap-4 px-4 py-5 active:bg-surface-muted transition-colors ${!n.read ? 'bg-primary-50/40' : ''}`}>
            <div className="mt-1 shrink-0">{n.icon}</div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <p className="text-body font-bold text-text-primary">{n.title}</p>
                <span className="text-caption text-neutral">{n.time}</span>
              </div>
              <p className="text-body-sm text-neutral leading-relaxed">{n.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-border bg-surface">
        <button onClick={onClose} className="w-full bg-[#4A7200] text-white py-4 rounded-2xl font-bold">Mark all as read</button>
      </div>
    </div>
  );
}

export default function MobileHeader({ profile = {} }) {
  const [showNotif, setShowNotif] = useState(false);
  const { firstName = 'Alex', lastName = 'Mercer' } = profile;
  
  return (
    <>
      <div className="lg:hidden sticky top-0 z-40 bg-surface px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <TrendingUp size={16} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="text-h4 font-bold text-primary tracking-tight">Expensify</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowNotif(true)}
            className="text-neutral hover:text-text-primary transition-colors relative"
          >
            <Bell size={22} strokeWidth={1.5} />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#D92D20] rounded-full border-2 border-surface" />
          </button>
          <Link to="/settings" className="w-9 h-9 rounded-full border-2 border-primary-50 overflow-hidden active:scale-95 transition-transform">
            <img 
              src={`https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=5B8C00&color=fff`} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </Link>
        </div>
      </div>
      {showNotif && <MobileNotificationOverlay onClose={() => setShowNotif(false)} />}
    </>
  );
}
