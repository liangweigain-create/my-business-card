// src/pages/CanvasPage.tsx
import { CanvasEditor } from '@/components/canvas/CanvasEditor';
import { useCanvasStore } from '@/stores/useCanvasStore';
import { ComponentType } from '@/types/canvas';

export const CanvasPage = () => {
  const addComponent = useCanvasStore((state) => state.addComponent);

  // --- 这里的逻辑完全复用之前冒烟测试的代码 ---
  const handleAddText = () => {
    addComponent({
      id: crypto.randomUUID(),
      type: ComponentType.TEXT,
      styles: { padding: '10px 20px', marginBottom: 10 },
      props: {
        content: '新文本组件',
        fontSize: 16,
        color: '#333333',
        fontWeight: 'bold',
      },
    });
  };

  const handleAddImage = () => {
    addComponent({
      id: crypto.randomUUID(),
      type: ComponentType.IMAGE,
      styles: { marginBottom: 15 },
      props: { src: '', width: '100%', radius: 8 },
    });
  };

  return (
    <div className="flex h-[calc(100vh-(--spacing(16)))] w-full overflow-hidden">
        {/* 左侧：简单的工具栏 (模拟) */}
        <aside className="w-64 bg-white border-r p-4 flex flex-col gap-3 overflow-y-auto">
            <h2 className="font-bold text-gray-700 mb-2">组件库</h2>
            <button 
                onClick={handleAddText}
                className="p-3 bg-blue-50 text-blue-600 rounded border border-blue-100 hover:bg-blue-100 transition-colors text-sm font-medium"
            >
                📝 拖拽文本
            </button>
            <button 
                onClick={handleAddImage}
                className="p-3 bg-emerald-50 text-emerald-600 rounded border border-emerald-100 hover:bg-emerald-100 transition-colors text-sm font-medium"
            >
                🖼️ 拖拽图片
            </button>
        </aside>

        {/* 右侧：画布区域 */}
        <div className="flex-1 bg-gray-100 relative overflow-auto flex items-center justify-center">
            <CanvasEditor />
        </div>
    </div>
  );
};