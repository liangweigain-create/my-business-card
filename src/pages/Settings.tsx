export default function Settings() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">系统设置</h1>
      
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">通用选项</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-700">启用深色模式</span>
            <button className="h-6 w-11 rounded-full bg-gray-200 ring-1 ring-gray-900/5 transition duration-200 ease-in-out">
              {/* 这里是个假的开关，以后我们可以做真的 */}
              <span className="inline-block h-6 w-6 translate-x-0 rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out" />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700">邮件通知</span>
             <span className="text-sm text-gray-500">已开启</span>
          </div>
        </div>
      </div>
    </div>
  )
}