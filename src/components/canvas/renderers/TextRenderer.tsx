// src/components/canvas/renderers/TextRenderer.tsx
import type { TextComponent } from '@/types/canvas';

interface Props {
  component: TextComponent;
}

export const TextRenderer = ({ component }: Props) => {
  // 解构出我们需要的数据
  const { styles, props } = component;

  return (
    <div
      style={{
        // 1. 处理通用布局样式 (BaseComponent styles)
        marginBottom: `${styles.marginBottom}px`,
        padding: styles.padding, // padding 已经是字符串 "10px" 吗？还是需要处理？
        
        // 2. 处理文本特定样式 (TextComponent props)
        // 🚧 你的任务：在这里把 fontSize, color, align, fontWeight 映射过来
        // 提示：注意 fontSize 是 number，CSS 需要 'px'
        fontSize: `${props.fontSize}px`,
        color: `${props.color}`,
        fontWeight: `${props.fontWeight}`,
      }}
    >
      {props.content}
    </div>
  );
};