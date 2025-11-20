export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-60 bg-white border-r border-gray-200 px-6 py-8">
        <h1 className="text-xl font-bold mb-8">管理后台</h1>

        <nav className="space-y-4">
          <a href="/admin/products" className="block text-gray-700 hover:text-black">
            🛒 产品管理
          </a>
          <a href="/admin/orders" className="block text-gray-700 hover:text-black">
            📦 订单管理
          </a>
        </nav>
      </aside>

      <main className="flex-1 p-10">
        {children}
      </main>
    </div>
  )
}