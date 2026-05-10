// src/components/DesktopHeader.jsx
import { useState, useRef, useEffect } from 'react';
import { Bell, CheckCircle, Clock } from 'lucide-react';

function NotificationPanel({ onClose }) {
  const notifications = [
    { id: 1, icon: <CheckCircle size={16} className="text-[#4A7200]" />, title: 'Export complete', desc: 'Your data was exported successfully.', time: 'Just now', read: false },
    { id: 2, icon: <Clock size={16} className="text-orange-500" />, title: 'Budget alert', desc: 'Transportation is 107% of budget.', time: '2h ago', read: false },
    { id: 3, icon: <CheckCircle size={16} className="text-[#4A7200]" />, title: 'Transaction added', desc: 'Starbucks — $8.50 recorded.', time: 'Yesterday', read: true },
    { id: 4, icon: <CheckCircle size={16} className="text-[#4A7200]" />, title: 'Monthly summary', desc: 'May 2026 report is ready.', time: '3d ago', read: true },
  ];
  const ref = useRef();
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <div ref={ref} className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-2xl border border-border z-50 overflow-hidden animate-fade-in">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <h3 className="font-semibold text-text-primary">Notifications</h3>
        <span className="text-caption bg-[#4A7200] text-white px-2 py-0.5 rounded-full">2 new</span>
      </div>
      <div className="divide-y divide-border max-h-72 overflow-y-auto">
        {notifications.map(n => (
          <div key={n.id} className={`flex gap-3 px-5 py-3.5 hover:bg-surface-muted transition-colors ${!n.read ? 'bg-primary-50/40' : ''}`}>
            <div className="mt-0.5 shrink-0">{n.icon}</div>
            <div className="flex-1 min-w-0">
              <p className="text-body-sm font-semibold text-text-primary">{n.title}</p>
              <p className="text-caption text-neutral mt-0.5 truncate">{n.desc}</p>
            </div>
            <span className="text-[11px] text-neutral shrink-0 mt-0.5">{n.time}</span>
          </div>
        ))}
      </div>
      <div className="px-5 py-3 border-t border-border text-center">
        <button className="text-caption font-semibold text-primary hover:underline">Mark all as read</button>
      </div>
    </div>
  );
}

export default function DesktopHeader() {
  const [showNotif, setShowNotif] = useState(false);

  return (
    <header className="hidden lg:flex items-center justify-end px-8 py-4 bg-surface sticky top-0 z-30">
      <div className="relative">
        <button 
          onClick={() => setShowNotif(!showNotif)}
          className="relative p-2 text-neutral hover:text-text-primary transition-colors"
        >
          <Bell size={24} />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#D92D20] rounded-full border-2 border-surface" />
        </button>
        {showNotif && <NotificationPanel onClose={() => setShowNotif(false)} />}
      </div>
    </header>
  );
}
