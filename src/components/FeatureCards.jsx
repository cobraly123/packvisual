import { useState } from 'react';

const FeatureCards = () => {
  const [selectedCard, setSelectedCard] = useState(1);

  const cards = [
    {
      id: 1,
      title: '供应商搜索',
      description: '快速找到符合您需求的优质供应商',
      icon: (
        <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {/* 美妆包材容器图标 - 化妆品瓶子/罐子 */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v1m6-1v1M9 19v1m6-1v1M5 9H4m1 6H4m15-6h1m-1 6h1M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 9h6v6H9z" />
          <circle cx="12" cy="8" r="1.5" fill="currentColor" />
        </svg>
      ),
    },
    {
      id: 2,
      title: '设计创意采购',
      description: '创新设计方案一站式采购服务',
      icon: (
        <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {/* 3D 设计立方体图标 */}
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21l-4.3-4.3c-.4-.4-.4-1 0-1.4L7 11l4.3 4.3c.4.4.4 1 0 1.4L7 21z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13l4-4 4 4-4 4-4-4z" opacity="0.5" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 3l4.3 4.3c.4.4.4 1 0 1.4L13 13l-4.3-4.3c-.4-.4-.4-1 0-1.4L13 3z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 13l4 4 4-4-4-4-4 4z" opacity="0.7" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-6 mb-8">
      {cards.map((card) => (
        <div
          key={card.id}
          onClick={() => setSelectedCard(card.id)}
          className={`bg-white rounded-xl overflow-hidden hover:shadow-md transition-all cursor-pointer ${
            selectedCard === card.id
              ? 'border-2 border-primary shadow-md ring-2 ring-primary ring-opacity-20'
              : 'border border-gray-200 shadow-sm'
          }`}
        >
          {/* 卡片图标区 */}
          <div className={`h-48 flex items-center justify-center transition-colors ${
            selectedCard === card.id ? 'bg-primary/5 text-primary' : 'bg-gray-50 text-gray-400'
          }`}>
            {card.icon}
          </div>

          {/* 卡片内容 */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
            <p className="text-gray-600">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeatureCards;
