import { useState } from 'react';

const AIPromptBox = () => {
  const [input, setInput] = useState('');
  const [agentMode, setAgentMode] = useState(false);

  const handleSubmit = () => {
    if (input.trim()) {
      console.log('提交内容:', input);
      console.log('Agent 模式:', agentMode);
      // 这里可以添加实际的提交逻辑
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-[32px] border border-gray-200 shadow-md p-6">
        {/* 文本输入区 */}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Describe your needs..."
          className="w-full h-32 resize-none border-none outline-none text-gray-900 placeholder-gray-400 text-base"
        />

        {/* 底部控件栏 */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          {/* Agent mode 开关 */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Agent mode</span>
            <button
              onClick={() => setAgentMode(!agentMode)}
              className={`relative w-11 h-6 rounded-full transition-all backdrop-blur-md ${
                agentMode ? 'bg-primary/80 shadow-md' : 'bg-gray-300/60'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  agentMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* 右侧按钮组 */}
          <div className="flex items-center gap-3">
            {/* 图片附件按钮 */}
            <button
              onClick={() => console.log('上传图片')}
              className="w-10 h-10 rounded-full flex items-center justify-center text-gray-600 bg-gray-100/50 backdrop-blur-md hover:bg-gray-200/60 hover:text-gray-800 transition-all border border-gray-200/50"
              title="上传图片"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </button>

            {/* 发送按钮 */}
            <button
              onClick={handleSubmit}
              disabled={!input.trim()}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all backdrop-blur-md border shadow-md ${
                input.trim()
                  ? 'bg-primary/90 hover:bg-primary border-primary/50 hover:shadow-lg'
                  : 'bg-gray-300/60 border-gray-300/50 cursor-not-allowed'
              }`}
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPromptBox;
