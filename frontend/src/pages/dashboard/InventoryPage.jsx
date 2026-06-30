import { useQuery } from '@tanstack/react-query'
import { inventoryApi } from '../../api/client'

export default function InventoryPage() {
  const { data: items = [], isLoading } = useQuery({
    queryKey: ['inventory'],
    queryFn: () => inventoryApi.list().then((r) => r.data),
  })

  return (
    <div>
      <h1 className="text-2xl font-bold">Inventory</h1>
      <p className="mt-1 text-sm text-white/50">Track product stock levels</p>

      <div className="card mt-8 overflow-x-auto">
        {isLoading ? (
          <p className="text-white/50">Loading...</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-white/50">
                <th className="pb-3 pr-4">Product</th>
                <th className="pb-3 pr-4">Quantity</th>
                <th className="pb-3 pr-4">Min. Quantity</th>
                <th className="pb-3 pr-4">Supplier</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const lowStock = item.quantity <= item.minimum_quantity
                return (
                  <tr key={item.id} className="border-b border-white/5">
                    <td className="py-3 pr-4 font-medium">{item.product}</td>
                    <td className="py-3 pr-4">{item.quantity}</td>
                    <td className="py-3 pr-4">{item.minimum_quantity}</td>
                    <td className="py-3 pr-4">{item.supplier || '—'}</td>
                    <td className="py-3">
                      {lowStock ? (
                        <span className="rounded-full bg-red-500/20 px-2.5 py-0.5 text-xs text-red-400">
                          Low Stock
                        </span>
                      ) : (
                        <span className="rounded-full bg-green-500/20 px-2.5 py-0.5 text-xs text-green-400">
                          OK
                        </span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
