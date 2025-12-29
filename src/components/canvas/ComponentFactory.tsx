// src/components/canvas/ComponentFactory.tsx
import { type CanvasComponent, ComponentType } from '@/types/canvas';
import { TextRenderer } from './renderers/TextRenderer';
import { ImageRenderer } from './renderers/ImageRenderer';

interface Props {
  component: CanvasComponent; // 接收任何类型的组件
}

export const ComponentFactory = ({ component }: Props) => {
  // 核心逻辑：根据 type 决定渲染谁
  // 这里的 switch 是 TS 类型收窄 (Narrowing) 的关键
  
  switch (component.type) {
    case ComponentType.TEXT:
      // TS 会自动推断出这里的 component 是 TextComponent 类型
      return <TextRenderer component={component} />;
      
    // 🚧 你的任务：处理 IMAGE 类型
    case ComponentType.IMAGE:
        return <ImageRenderer component={component}/>
    
    default:
      // 企业级兜底：万一遇到未知的 type (比如旧数据)，不要让页面崩溃
      return <div className="text-red-500">Unknown component type</div>;
  }
};