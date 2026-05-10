import { useState } from 'react';
import { 
  Download, Trash2, Camera, Shield, Smartphone, Link, 
  UploadCloud, User, Plus, Landmark, CreditCard, RefreshCw, 
  Settings as SettingsIcon, Bell, ChevronRight, Edit3, 
  Lock, Fingerprint, LogOut, Globe, X, Check, Eye, ShieldCheck, Zap
} from 'lucide-react';

export default function Settings({ expenses, profile = {}, onUpdateProfile, onClearAll, onLogout }) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isAddingAccount, setIsAddingAccount] = useState(false);
  
  const [tempProfile, setTempProfile] = useState({
    firstName: profile.firstName || 'Alex',
    lastName: profile.lastName || 'Mercer',
    email: profile.email || 'alex@expensify.com'
  });

  const [newAccount, setNewAccount] = useState({ name: '', last4: '' });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setTempProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = () => {
    onUpdateProfile(tempProfile);
    setIsEditingProfile(false);
    alert('Profile updated successfully!');
  };

  const handleToggle = (key) => {
    const updatedNotifications = {
      ...profile.notifications,
      [key]: !profile.notifications?.[key]
    };
    onUpdateProfile({ notifications: updatedNotifications });
  };

  const handleCurrencyChange = (e) => {
    onUpdateProfile({ currency: e.target.value });
  };

  const handleAddAccount = (e) => {
    e.preventDefault();
    if (!newAccount.name || !newAccount.last4) return;
    const updatedAccounts = [
      ...(profile.accounts || []),
      { id: Date.now().toString(), name: newAccount.name, last4: newAccount.last4, type: 'Savings' }
    ];
    onUpdateProfile({ accounts: updatedAccounts });
    setNewAccount({ name: '', last4: '' });
    setIsAddingAccount(false);
  };

  const removeAccount = (id) => {
    const updatedAccounts = profile.accounts.filter(a => a.id !== id);
    onUpdateProfile({ accounts: updatedAccounts });
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface pb-24 lg:pb-12 relative">
      
      {/* Edit Profile Modal (Now used for Mobile) */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsEditingProfile(false)} />
          <div className="bg-white rounded-[2rem] p-8 w-full max-w-md relative z-10 shadow-2xl border border-border">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-h4 font-bold text-text-primary">Edit Profile</h3>
              <button onClick={() => setIsEditingProfile(false)} className="text-neutral hover:text-text-primary">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-caption font-bold text-text-primary">First Name</label>
                <input 
                  type="text" 
                  name="firstName"
                  value={tempProfile.firstName}
                  onChange={handleProfileChange}
                  className="input"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-caption font-bold text-text-primary">Last Name</label>
                <input 
                  type="text" 
                  name="lastName"
                  value={tempProfile.lastName}
                  onChange={handleProfileChange}
                  className="input"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-caption font-bold text-text-primary">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={tempProfile.email}
                  onChange={handleProfileChange}
                  className="input"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={() => setIsEditingProfile(false)} className="btn-secondary flex-1">Cancel</button>
                <button onClick={handleSaveProfile} className="bg-[#4F7011] text-white px-6 py-3 rounded-xl font-bold flex-1">Save</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Account Modal */}
      {isAddingAccount && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsAddingAccount(false)} />
          <div className="bg-white rounded-[2rem] p-8 w-full max-w-md relative z-10 shadow-2xl border border-border">
            <h3 className="text-h4 font-bold text-text-primary mb-6">Add Bank Account</h3>
            <form onSubmit={handleAddAccount} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-caption font-bold text-text-primary">Bank Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Chase Bank" 
                  className="input" 
                  value={newAccount.name}
                  onChange={e => setNewAccount({...newAccount, name: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-caption font-bold text-text-primary">Last 4 Digits</label>
                <input 
                  type="text" 
                  placeholder="1234" 
                  maxLength={4} 
                  className="input" 
                  value={newAccount.last4}
                  onChange={e => setNewAccount({...newAccount, last4: e.target.value})}
                  required
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsAddingAccount(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" className="bg-[#4F7011] text-white px-6 py-3 rounded-xl font-bold flex-1">Add Account</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- DESKTOP VIEW --- */}
      <div className="hidden lg:block p-8 lg:p-12 max-w-[1600px] w-full mx-auto">
        <div className="mb-10">
          <h1 className="text-h1 font-bold text-text-primary">Settings</h1>
          <p className="text-body text-neutral mt-1">Manage your account preferences and security.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Profile Information */}
          <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
            <h3 className="text-h4 font-bold text-text-primary mb-8 flex items-center gap-2">
              <User size={22} className="text-[#4F7011]" />
              Profile Information
            </h3>
            
            <div className="flex gap-8 items-start">
              <div className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#F0F4E8]">
                  <img src={`https://ui-avatars.com/api/?name=${profile.firstName}+${profile.lastName}&background=5B8C00&color=fff`} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <button className="text-[12px] font-bold text-[#4F7011] bg-[#F0F4E8] px-3 py-1.5 rounded-lg hover:bg-[#E5EDD9] transition-colors">Change Picture</button>
              </div>
              
              <div className="flex-1 grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-caption font-bold text-text-primary">First Name</label>
                  <input 
                    type="text" 
                    name="firstName"
                    value={tempProfile.firstName}
                    onChange={handleProfileChange}
                    className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:border-[#4F7011] focus:ring-2 focus:ring-[#F0F4E8] outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-caption font-bold text-text-primary">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName"
                    value={tempProfile.lastName}
                    onChange={handleProfileChange}
                    className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:border-[#4F7011] focus:ring-2 focus:ring-[#F0F4E8] outline-none"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-caption font-bold text-text-primary">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={tempProfile.email}
                    onChange={handleProfileChange}
                    className="w-full bg-white border border-border rounded-xl px-4 py-3 focus:border-[#4F7011] focus:ring-2 focus:ring-[#F0F4E8] outline-none"
                  />
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <button onClick={handleSaveProfile} className="bg-[#4F7011] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#3D570D] transition-colors shadow-lg">Save Changes</button>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
            <h3 className="text-h4 font-bold text-text-primary mb-8 flex items-center gap-2">
              <Globe size={22} className="text-[#4F7011]" />
              Preferences
            </h3>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-caption font-bold text-text-primary">Primary Currency</label>
                <div className="relative">
                  <select 
                    value={profile.currency}
                    onChange={handleCurrencyChange}
                    className="w-full appearance-none bg-white border border-border rounded-xl px-4 py-3 pr-10 outline-none focus:border-[#4F7011] focus:ring-2 focus:ring-[#F0F4E8]"
                  >
                    <option value="USD ($)">USD - US Dollar</option>
                    <option value="INR (₹)">INR - Indian Rupee</option>
                    <option value="EUR (€)">EUR - Euro</option>
                    <option value="GBP (£)">GBP - British Pound</option>
                  </select>
                  <ChevronRight size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral rotate-90" />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-caption font-bold text-text-primary">Timezone</label>
                <div className="relative">
                  <select 
                    className="w-full appearance-none bg-white border border-border rounded-xl px-4 py-3 pr-10 outline-none focus:border-[#4F7011] focus:ring-2 focus:ring-[#F0F4E8]"
                  >
                    <option value="(GMT-08:00) Pacific Time">(GMT-08:00) Pacific Time</option>
                    <option value="(GMT+00:00) London"> (GMT+00:00) London</option>
                    <option value="(GMT+05:30) Mumbai"> (GMT+05:30) Mumbai</option>
                  </select>
                  <ChevronRight size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral rotate-90" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Security */}
          <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
            <h3 className="text-h4 font-bold text-text-primary mb-8 flex items-center gap-2">
              <Shield size={22} className="text-[#4F7011]" />
              Security
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b border-[#F5F7F2]">
                <div>
                  <p className="text-body-sm font-bold text-text-primary">Change Password</p>
                  <p className="text-caption text-neutral">Update your password regularly to keep your account secure.</p>
                </div>
                <button className="bg-[#E5EDD9] text-[#4F7011] px-4 py-2 rounded-lg font-bold text-caption hover:bg-[#D9E6C3] transition-colors">Update</button>
              </div>
              
              <div className="flex items-center justify-between py-4 border-b border-[#F5F7F2]">
                <div>
                  <p className="text-body-sm font-bold text-text-primary">Two-Factor Authentication</p>
                  <p className="text-caption text-neutral">Add an extra layer of security to your account.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-12 h-6 bg-[#4F7011] rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </button>
                  <Check size={16} className="text-[#4F7011]" />
                </div>
              </div>

              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="text-body-sm font-bold text-text-primary">Active Sessions</p>
                  <p className="text-caption text-neutral">Manage devices currently logged into your account.</p>
                </div>
                <button className="text-[#4F7011] font-bold text-caption hover:underline">Manage</button>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
            <h3 className="text-h4 font-bold text-text-primary mb-8 flex items-center gap-2">
              <Bell size={22} className="text-[#4F7011]" />
              Notifications
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b border-[#F5F7F2]">
                <div>
                  <p className="text-body-sm font-bold text-text-primary">Email Summaries</p>
                  <p className="text-caption text-neutral">Receive weekly financial summaries via email.</p>
                </div>
                <button 
                  onClick={() => handleToggle('email')}
                  className={`w-12 h-6 rounded-full relative transition-colors ${profile.notifications?.email ? 'bg-[#4F7011]' : 'bg-[#E0E0E0]'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${profile.notifications?.email ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
              
              <div className="flex items-center justify-between py-4 border-b border-[#F5F7F2]">
                <div>
                  <p className="text-body-sm font-bold text-text-primary">Unusual Activity</p>
                  <p className="text-caption text-neutral">Get immediate alerts for large or suspicious transactions.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-12 h-6 bg-[#4F7011] rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </button>
                  <Check size={16} className="text-[#4F7011]" />
                </div>
              </div>

              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="text-body-sm font-bold text-text-primary">Budget Limits</p>
                  <p className="text-caption text-neutral">Notify me when I reach 80% of any set budget.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-12 h-6 bg-[#4F7011] rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </button>
                  <Check size={16} className="text-[#4F7011]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Connected Accounts */}
        <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-h4 font-bold text-text-primary flex items-center gap-2">
              <Landmark size={22} className="text-[#4F7011]" />
              Connected Accounts
            </h3>
            <button 
              onClick={() => setIsAddingAccount(true)}
              className="flex items-center gap-2 text-[#4F7011] font-bold text-caption hover:underline"
            >
              <Plus size={16} />
              Link Account
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(profile.accounts || []).map(acc => (
              <div key={acc.id} className="flex items-center justify-between p-6 bg-white border border-[#F0F4E8] rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#F0F4E8] flex items-center justify-center text-[#4F7011]">
                    <Landmark size={28} />
                  </div>
                  <div>
                    <p className="text-body font-bold text-text-primary">{acc.name}</p>
                    <p className="text-caption text-neutral font-medium">{acc.type} •••• {acc.last4}</p>
                  </div>
                </div>
                <button onClick={() => removeAccount(acc.id)} className="text-neutral hover:text-[#D92D20]"><RefreshCw size={20} /></button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* --- MOBILE VIEW --- */}
      <div className="lg:hidden p-4 space-y-4 max-w-[1600px] w-full mx-auto">
        <div className="mb-4 pt-4">
          <h1 className="text-[2.25rem] font-bold text-text-primary leading-tight">Settings</h1>
        </div>

        {/* Mobile Profile Card */}
        <div className="bg-white rounded-[2.5rem] p-6 border border-[#F0F4E8] shadow-sm">
          <h3 className="text-body font-bold text-text-primary mb-6">Profile</h3>
          <div className="flex items-center gap-5 mb-8">
            <div className="w-20 h-20 rounded-full border-2 border-[#F0F4E8] overflow-hidden shrink-0">
              <img src={`https://ui-avatars.com/api/?name=${profile.firstName}+${profile.lastName}&background=5B8C00&color=fff`} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="text-h4 font-bold text-text-primary truncate">{profile.firstName} {profile.lastName}</p>
              <p className="text-body-sm text-neutral truncate">{profile.email}</p>
            </div>
          </div>
          <button 
            onClick={() => {
              setTempProfile({ firstName: profile.firstName, lastName: profile.lastName, email: profile.email });
              setIsEditingProfile(true);
            }}
            className="w-full flex items-center justify-between py-3 border-t border-border group active:bg-surface-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              <Edit3 size={20} className="text-text-primary" />
              <span className="text-body font-medium text-text-primary">Edit Profile Information</span>
            </div>
            <ChevronRight size={22} className="text-neutral" />
          </button>
        </div>

        {/* Mobile Preferences Card */}
        <div className="bg-white rounded-[2.5rem] p-6 border border-[#F0F4E8] shadow-sm">
          <h3 className="text-body font-bold text-text-primary mb-6">Preferences</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between py-1 group relative">
              <div className="flex items-center gap-3">
                <Landmark size={20} className="text-text-primary" />
                <span className="text-body font-medium text-text-primary">Primary Currency</span>
              </div>
              <div className="relative">
                <select 
                  value={profile.currency} 
                  onChange={handleCurrencyChange}
                  className="bg-transparent text-body font-medium text-neutral outline-none cursor-pointer pr-7 appearance-none"
                >
                  <option value="USD ($)">USD ($)</option>
                  <option value="INR (₹)">INR (₹)</option>
                  <option value="EUR (€)">EUR (€)</option>
                  <option value="GBP (£)">GBP (£)</option>
                </select>
                <ChevronRight size={20} className="text-neutral absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
            <div className="flex items-center justify-between py-4 border-t border-border">
              <div className="flex items-center gap-3">
                <Bell size={20} className="text-text-primary" />
                <div>
                  <p className="text-body font-medium text-text-primary">Push Notifications</p>
                  <p className="text-[12px] text-neutral">Alerts for transactions</p>
                </div>
              </div>
              <button 
                onClick={() => handleToggle('push')}
                className={`w-14 h-7 rounded-full relative transition-all ${profile.notifications?.push ? 'bg-[#4F7011]' : 'bg-[#E0E0E0]'}`}
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${profile.notifications?.push ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between py-4 border-t border-border">
              <div className="flex items-center gap-3">
                <Globe size={20} className="text-text-primary" />
                <div>
                  <p className="text-body font-medium text-text-primary">Email Summaries</p>
                  <p className="text-[12px] text-neutral">Weekly spending reports</p>
                </div>
              </div>
              <button 
                onClick={() => handleToggle('email')}
                className={`w-14 h-7 rounded-full relative transition-all ${profile.notifications?.email ? 'bg-[#4F7011]' : 'bg-[#E0E0E0]'}`}
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${profile.notifications?.email ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Security Card */}
        <div className="bg-white rounded-[2.5rem] p-6 border border-[#F0F4E8] shadow-sm">
          <h3 className="text-body font-bold text-text-primary mb-6">Security</h3>
          <div className="space-y-2">
            <button className="w-full flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Lock size={20} className="text-text-primary" />
                <span className="text-body font-medium text-text-primary">Change Password</span>
              </div>
              <ChevronRight size={22} className="text-neutral" />
            </button>
            <div className="flex items-center justify-between py-4 border-t border-border">
              <div className="flex items-center gap-3">
                <Fingerprint size={20} className="text-text-primary" />
                <div>
                  <p className="text-body font-medium text-text-primary">Biometric Authentication</p>
                  <p className="text-[12px] text-neutral">Face ID / Touch ID</p>
                </div>
              </div>
              <span className="bg-[#E5EDD9] text-[#4F7011] px-3 py-1 rounded-lg text-[12px] font-bold uppercase tracking-wider">Enabled</span>
            </div>
          </div>
        </div>

        {/* Mobile Connected Accounts */}
        <div className="bg-white rounded-[2.5rem] p-6 border border-[#F0F4E8] shadow-sm">
          <h3 className="text-body font-bold text-text-primary mb-6">Connected Accounts</h3>
          <div className="space-y-6">
            {(profile.accounts || []).map(acc => (
              <div key={acc.id} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#4F7011] flex items-center justify-center text-white">
                    <Landmark size={24} />
                  </div>
                  <div>
                    <p className="text-body font-bold text-text-primary">{acc.name}</p>
                    <p className="text-[12px] text-neutral font-medium">•••• {acc.last4}</p>
                  </div>
                </div>
                <button onClick={() => removeAccount(acc.id)} className="text-[12px] font-bold text-[#D92D20] bg-[#FFF0F0] px-4 py-2 rounded-full active:bg-[#FFD6D6]">Disconnect</button>
              </div>
            ))}
            <button 
              onClick={() => setIsAddingAccount(true)}
              className="w-full py-4 border-2 border-dashed border-border rounded-[1.25rem] flex items-center justify-center gap-2 text-[#4F7011] font-bold text-body active:bg-primary-50 transition-colors"
            >
              <Plus size={20} />
              Add Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
