export default function Drawer({ open, close, children }: any) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/40">
      <div className="absolute right-0 top-0 h-full w-full max-w-lg bg-white p-6 overflow-y-auto">
        <div className="flex justify-end mb-4">
          <button onClick={close} className="text-2xl text-gray-500">
            ×
          </button>
        </div>

        {children}
      </div>
    </div>
  )
}