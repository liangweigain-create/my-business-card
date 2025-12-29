// 1. 使用常量对象代替 Enum
// "as const" 告诉 TS：这些属性是只读的，且值就是字面量 'text'，而不是 string
export const ComponentType = {
  TEXT: 'text',           // 对应之前的 TEXT = 'text'
  IMAGE: 'image',
  CONTAINER: 'container',
} as const;

// 这是一个 TypeScript 小技巧：
// 自动从上面的对象中提取出类型： 'text' | 'image' | 'container'
// 这样我们在写代码时，依然能享受到 ComponentType.TEXT 的智能提示
export type ComponentType = (typeof ComponentType)[keyof typeof ComponentType];
// 2. 定义公共属性 (所有人都有的字段)
interface BaseComponent {
  id: string;              // 唯一标识符 (UUID)
  type: ComponentType;     // <--- 注意这里！使用了上面定义的 Enum
  styles: {
    padding?: string;      // 例如 "10px"
    marginBottom?: number; // 间距
  };
}

// 3. 定义具体组件 (文本组件)
export interface TextComponent extends BaseComponent {
  // 核心魔法：强制 type 只能是 TEXT
  // 这告诉 TS：“只要 type 是 'text'，那它一定有 content 和 fontSize 属性”
  type: typeof ComponentType.TEXT; 
  
  props: {
    content: string;       // 实际文字内容
    fontSize: number;      // 字号
    color: string;         // 颜色
    fontWeight: 'normal' | 'bold'; 
    
    // 你之前提到的逻辑：绑定字段
    // 如果这个字段有值 (e.g. 'user_name')，就去优先读用户数据
    bindTo?: 'user_name' | 'user_title' | 'company_name' | 'company_address';
  };
}

// 4. 定义具体组件 (图片组件)
export interface ImageComponent extends BaseComponent {
  type: typeof ComponentType.IMAGE; // 强制 type 只能是 IMAGE
  
  props: {
    src: string;           // 图片地址
    width: string;         // 宽度
    radius: number;        // 圆角 (0=矩形, 50=圆形)
    
    // 图片也可以绑定数据 (e.g. 绑定到用户头像)
    bindTo?: 'user_avatar' | 'company_logo'; 
  };
}

// 5. 组件联合类型
export type CanvasComponent = TextComponent | ImageComponent;

/**
 * CardSchema: 名片的根数据结构
 * 这就是我们将要存入数据库 (DB) 的完整 JSON 对象
 */
export interface CardSchema {
  // 1. 元数据 (Metadata)
  id: string;
  title: string;
  version: number; // 当前数据结构版本，例如 1
  createdAt: string; // ISO Date String
  updatedAt: string;

  // 2. 画布全局配置 (Global Config)
  config: {
    // 基础尺寸 (通常基于移动端标准，如 375x667 或 100% 高度)
    width: number;  
    height: number; 
    
    // 全局样式
    backgroundColor: string; // 画布背景
    backgroundImage?: string; // 支持背景图
    
    // 你的业务逻辑：Global Scope 的一些默认值可以在这里覆盖吗？
    // 或者这里仅存视觉配置，而公司地址等信息存 props 的 bindTo？
    // 建议：这里只存视觉 (Visual)，数据 (Data) 走 bindTo 逻辑。
    themeColor: string; // 主题色 (影响按钮、高亮文本)
  };

  // 3. 组件树 (The Tree)
  // 这里使用了我们刚才定义的联合类型
  components: CanvasComponent[];
}