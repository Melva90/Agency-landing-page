export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen py-20">
      <div className="flex items-center gap-3 text-sm text-gray-400">
        <span className="w-4 h-4 rounded-full border-2 border-gray-600 border-t-white animate-spin" />
        Loading content…
      </div>
    </div>
  );
}
