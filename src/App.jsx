import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FeatureCards from './components/FeatureCards';
import AIPromptBox from './components/AIPromptBox';

function App() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
      {/* 左侧导航栏 */}
      <Sidebar />
      
      {/* 右侧主内容区 */}
      <div className="flex-1 flex flex-col">
        {/* 顶部栏 */}
        <Header />
        
        {/* 主内容 */}
        <main className="flex-1 p-8">
          {/* 功能卡片 */}
          <FeatureCards />
          
          {/* 页面主标题 */}
          <h1 className="text-3xl font-bold text-gray-900 mb-8 mt-8 text-center">
            包材对接，AI更懂你的需求
          </h1>
          
          {/* AI 提示框 */}
          <AIPromptBox />
        </main>
      </div>
    </div>
  );
}

export default App;
