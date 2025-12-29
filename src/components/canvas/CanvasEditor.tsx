// src/components/canvas/CanvasEditor.tsx
import { useCanvasStore } from '@/stores/useCanvasStore'; // 注意路径是 store 还是 stores
import { ComponentFactory } from './ComponentFactory';
import type { CSSProperties } from 'react';

export const CanvasEditor = () => {
  const activeCard = useCanvasStore((state) => state.activeCard);
  const { config, components } = activeCard;

  // 1. 定义样式对象
  const containerStyles: CSSProperties = {
    // 加上 'px' 后缀，因为 config 中存储的是数字
    // 如果 config.width 是 375，必须转为 '375px'
    width: config.width ? `${config.width}px` : '100%',
    height: config.height ? `${config.height}px` : 'auto',
    backgroundColor: config.backgroundColor || '#ffffff',
    position: 'relative', // 确保子元素定位准确
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-8">
      
      {/* 2. 修正 style 属性写法 */}
      <div
        className="shadow-2xl overflow-hidden transition-all duration-300"
        style={containerStyles} // 👈 只需要一层括号引用变量
      >
        
        {/* 3. 优化渲染逻辑：直接交给工厂，不需要 if 判断 */}
        {components.map((component) => (
          <ComponentFactory 
            key={component.id} // 必须有 key
            component={component} 
          />
        ))}

        {/* 空状态提示 */}
        {components.length === 0 && (
          <div className="flex h-full items-center justify-center text-gray-400 select-none">
            暂无组件，请从左侧拖拽添加
          </div>
        )}
      </div>
    </div>
  );
};