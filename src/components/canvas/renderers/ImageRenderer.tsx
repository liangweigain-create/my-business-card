// src/components/canvas/renderers/ImageRenderer.tsx
import type { ImageComponent } from '@/types/canvas';
import type { CSSProperties } from 'react';

interface Props {
  component: ImageComponent;
}

export const ImageRenderer = ({ component }: Props) => {
  const { styles, props } = component;

  // 1. 样式对象封装
  const imageStyle: CSSProperties = {
    display: 'block',
    marginBottom: styles.marginBottom ? `${styles.marginBottom}px` : undefined,
    // 直接使用 props.width，假设数据源里已经包含了单位 (e.g., '100%', '300px')
    width: props.width || '100%', 
    height: 'auto', // 保持比例
    borderRadius: props.radius ? `${props.radius}px` : undefined,
    objectFit: 'cover', // 防止图片被拉伸变形
  };

  // 2. 空状态 (Placeholder)
  if (!props.src) {
     return (
        <div 
          // 组合使用 style 和 Tailwind class
          style={{ 
             ...imageStyle,
             height: '150px', // 占位符给个默认高度，否则看不见
             objectFit: undefined // 占位符不需要 object-fit
          }}
          // 使用 Tailwind 做灰色背景和虚线边框
          className="bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm"
        >
            点击上传图片
        </div>
     );
  }

  // 3. 正常渲染
  return (
    <img 
      src={props.src}
      alt="User upload"
      style={imageStyle}
    />
  );
};