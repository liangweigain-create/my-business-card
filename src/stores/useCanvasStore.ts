import { create } from "zustand";
import type { CardSchema, CanvasComponent } from "@/types/canvas";

// States
interface CanvasState {
    activeCard: CardSchema;

    selectedComponentId: string | null;

    isPreviewMode: boolean;
}

// Actions
interface CanvasAction {
    addComponent: (component: CanvasComponent) => void;
    selectComponent: (id: string | null) => void;
    // 核心难点：更新组件
    // 我们只更新部分属性 (Partial)，不需要传入整个新组件
    updateComponent: (id: string, updates: Partial<CanvasComponent['props']>) => void;
    // 布局操作 (拖拽排序用)
    reorderComponents: (newOrder: CanvasComponent[]) => void;
}

// 组合类型
type CanvasStore = CanvasState & CanvasAction;


export const useCanvasStore = create<CanvasStore>()((set) => ({
    selectedComponentId: null,
    isPreviewMode: false,

    activeCard: {
        id: 'default_draft',
        title: '未命名名片',
        version: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),

        config: {
            width: 375,
            height: 667,
            backgroundColor: '#ffffff',
            themeColor: '#3B82F6',
        },
        components: []
    },

    selectComponent: (id) => set({selectedComponentId: id}),

    addComponent: (component) => set((state) => {
        return {
            activeCard:{
                ...state.activeCard,
                components:[...state.activeCard.components, component]
            }
        }
    }),

    updateComponent: (id, updates) => set((state) => {
        return {
            activeCard: { 
                ...state.activeCard,
                components: state.activeCard.components.map((com) => {
                    if (com.id === id) {
                        return {
                            ...com,
                            props: {
                                ...com.props,
                                ...updates
                            }
                        } as CanvasComponent
                    }
                    else return com;
                })
            }
        }
    }),

    reorderComponents: (newOrder) => set((state) => {
        return {
            activeCard: {
                ...state.activeCard,
                components: newOrder
            }
        }
    })
}))
