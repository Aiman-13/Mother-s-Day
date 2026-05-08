export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-cream dark:bg-nightSky z-[100]">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-4 border-rose border-t-transparent animate-spin" />
        <span className="absolute inset-0 flex items-center justify-center text-xl">❤️</span>
      </div>
    </div>
  );
}