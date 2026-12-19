
export default function Modal({ open, close, children, zIndex = "z-50" }: any) {
  if (!open) return null

  return (
    <div className={`fixed inset-0 ${zIndex} bg-black/40 flex items-center justify-center p-4`}>
      <div className="bg-white rounded-xl w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={close}
          className="absolute right-4 top-3 text-xl text-gray-500"
        >
          ×
        </button>

        {children}
      </div>
    </div>
  )
}
