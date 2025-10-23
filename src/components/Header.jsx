const Header = () => {
  return (
    <header className="bg-transparent backdrop-blur-sm px-8 py-4 flex justify-end items-center gap-4">
      {/* 登录链接 */}
      <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
        登录
      </a>

      {/* 成为供应商按钮 */}
      <button className="px-5 py-2 bg-white/30 backdrop-blur-md text-gray-800 border border-white/50 rounded-lg hover:bg-white/40 transition-all shadow-sm">
        成为供应商
      </button>

      {/* 用户头像 */}
      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
        LY
      </div>
    </header>
  );
};

export default Header;
