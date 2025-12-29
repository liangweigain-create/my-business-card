import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * 合并 Tailwind 类名的通用工具函数
 * 1. 使用 clsx 处理条件逻辑 (conditional classes)
 * 2. 使用 twMerge 处理样式冲突 (style conflicts)
 */

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}