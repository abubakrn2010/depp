export default function StatCard({
  title,
  value,
  subtitle,
}: any) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <p className="text-sm text-gray-500">{title}</p>

      <h2 className="text-2xl font-semibold text-gray-900 mt-2">
        {value}
      </h2>

      {subtitle && (
        <p className="text-sm text-gray-500 mt-2">
          {subtitle}
        </p>
      )}
    </div>
  )
}