export default function PageContainer({ title, subtitle, children }) {
  return (
    <div className="max-w-4xl mx-auto bg-gray-100 p-6 rounded-xl">
      <div className="mb-6">
        {title && (
          <h1 className="text-2xl uppercase tracking-wider font-Bold text-gray-900 mb-1">
            {title}
          </h1>
        )}
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>

      {children}
    </div>
  );
}
