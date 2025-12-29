// src/App.tsx
import { Outlet, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils/merge";
import { useSidebarStore } from "./stores/sidebar-store"; // 确保路径正确
import { Menu, Settings, Palette, LayoutDashboard } from "lucide-react"; // 引入新图标

function App() {
  const isOpen = useSidebarStore((state) => state.isOpen);
  const toggle = useSidebarStore((state) => state.toggle);

  // 提取一个通用的 Link 样式类，避免重复代码
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
      isActive
        ? "bg-gray-800 text-white"
        : "text-gray-400 hover:bg-gray-800 hover:text-white"
    );

  return (
    <div className="flex h-screen w-full bg-gray-950 text-white">
      {/* 2. 侧边栏 */}
      <aside
        className={cn(
          "flex flex-col border-r border-gray-800 p-4 transition-all ease-in-out duration-300 overflow-hidden",
          isOpen ? "w-64" : "w-0 p-0 border-none" // 优化：关闭时去掉 padding 和 border 防止细线残留
        )}
      >
        <div className="italic mb-8 flex items-center gap-2 px-2 font-bold text-xl tracking-tight text-blue-500">
          Enterprise
        </div>

        <nav className="flex flex-col gap-2">
          {/* Dashboard */}
          <NavLink to="/" className={linkClass}>
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          {/* Canvas - 新增页面 */}
          <NavLink to="/canvas" className={linkClass}>
            <Palette size={18} />
            <span>Canvas Editor</span>
          </NavLink>

          {/* Settings */}
          <NavLink to="/settings" className={linkClass}>
            <Settings size={18} />
            <span>Settings</span>
          </NavLink>
        </nav>
      </aside>

      {/* 3. 内容区 */}
      <main className="flex-1 flex flex-col overflow-hidden bg-gray-50">
        <header className="flex items-center h-14 px-4 border-b bg-white shadow-sm shrink-0">
          <button 
            onClick={toggle} 
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <Menu className="h-5 w-5 text-gray-700" />
          </button>
        </header>

        {/* 这里去掉了 p-6 和 container，因为 Canvas 通常需要全屏铺满 
           由子页面自己决定是否需要 padding
        */}
        <div className="flex-1 overflow-hidden relative">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default App;