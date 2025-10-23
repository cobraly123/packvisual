import { useState } from 'react';

const Sidebar = () => {
  const [activeLink, setActiveLink] = useState('home');

  const navItems = [
    { 
      id: 'home', 
      label: '主页', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    { 
      id: 'history', 
      label: '历史搜索', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    { 
      id: 'favorites', 
      label: '我的收藏', 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      )
    },
  ];

  return (
    <div className="w-64 bg-white/60 backdrop-blur-xl border-r border-white/50 flex flex-col shadow-lg">
      {/* Logo */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary">PackVisual</h1>
      </div>

      {/* 导航链接 */}
      <nav className="flex-1 px-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveLink(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 mb-2 rounded-md transition-all ${
              activeLink === item.id
                ? 'bg-primary/20 backdrop-blur-sm text-primary font-semibold border border-primary/30'
                : 'text-gray-600 hover:bg-indigo-50/50 hover:backdrop-blur-sm hover:text-primary'
            }`}
          >
            <span className={activeLink === item.id ? 'text-primary' : 'text-gray-500'}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* 底部设置 */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={() => setActiveLink('settings')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all ${
            activeLink === 'settings'
              ? 'bg-primary/20 backdrop-blur-sm text-primary font-semibold border border-primary/30'
              : 'text-gray-600 hover:bg-indigo-50/50 hover:backdrop-blur-sm hover:text-primary'
          }`}
        >
          <span className={activeLink === 'settings' ? 'text-primary' : 'text-gray-500'}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </span>
          <span>设置</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
