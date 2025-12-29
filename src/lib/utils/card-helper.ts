// src/utils/card-helper.ts
import type { FieldKey } from "@/types/canvas"; // 👈 记得引入刚才定义的类型

// 这里我们需要给参数加上类型，防止乱传参
// userInfo 和 globalConfig 暂时用 any 或者 Record<string, string> 代替，后面有了真实数据结构再替换
export function getCardField(
  fieldKey: FieldKey, 
  userInfo: Record<string, any>, 
  globalConfig: Record<string, any>
): string {
  
  // 👇 这里填入我们刚才确认的逻辑
  // 1. 优先取个人值
  if (userInfo && userInfo[fieldKey]) {
    return userInfo[fieldKey];
  }

  // 2. 否则取全局值
  if (globalConfig && globalConfig[fieldKey]) {
    return globalConfig[fieldKey];
  }

  return ""; // 兜底返回空字符串
}