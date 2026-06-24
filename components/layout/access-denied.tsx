export function AccessDenied({
  description = "You do not have permission to view this page.",
}: {
  description?: string;
}) {
  return (
    <div className="rounded-[32px] border border-orange-100 bg-white p-8 shadow-sm">
      <p className="text-sm font-extrabold uppercase tracking-wider text-orange-600">
        Access denied
      </p>
      <h1 className="mt-3 text-3xl font-extrabold text-gray-950">
        This area is restricted
      </h1>
      <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-gray-500">
        {description}
      </p>
    </div>
  );
}
