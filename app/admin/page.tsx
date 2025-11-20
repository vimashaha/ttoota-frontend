export default function AdminHome() {
  return (
    <div className="p-10 space-y-6">
      <h1 className="text-3xl font-bold">管理后台</h1>

      <div className="space-y-4">
        <a href="/admin/products" className="block p-4 border rounded-lg hover:bg-gray-50">
          🛒 产品管理
        </a>

        <a href="/admin/orders" className="block p-4 border rounded-lg hover:bg-gray-50">
          📦 订单管理
        </a>
      </div>
    </div>
  );
}
