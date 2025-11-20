export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-60 bg-white border-r border-gray-200 px-6 py-8">
        <h2 className="text-xl font-semibold mb-6">管理后台</h2>

        <nav className="flex flex-col gap-4">
          <a href="/admin" className="text-gray-700 hover:text-black">
            仪表盘
          </a>
          <a href="/admin/products" className="text-gray-700 hover:text-black">
            产品管理
          </a>
          <a href="/admin/orders" className="text-gray-700 hover:text-black">
            订单管理
          </a>
        </nav>
      </aside>

      <main className="flex-1 p-10">{children}</main>
    </div>
  );
}