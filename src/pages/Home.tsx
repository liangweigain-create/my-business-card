// 模拟的数据源
const stats = [
  { label: "总收入", value: "$45,231.89", trend: "+20.1% from last month" },
  { label: "活跃订阅", value: "+2350", trend: "+180.1% from last month" },
  { label: "本月销售", value: "+12,234", trend: "+19% from last month" },
  { label: "当前在线", value: "+573", trend: "+201 since last hour" },
];

export default function Home() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      
      {/* 👇 请在这里写 Grid 容器和 map 循环 */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {stats.map((card) => {
            return (<div className="text-gray-600 p-2 flex flex-col gap-2 rounded-xl border bg-white text-card-foreground shadow-sm">
                <h1 className="text-sm text-gray-500 font-medium">{card.label}</h1>
                <h2 className="text-2xl font-bold">{card.value}</h2>
                <p className="text-xs text-gray-500">{card.trend}</p>
            </div>)
        })}
      </div>
    </div>
  );
}