export default function Loader() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink">
      <div className="font-mono text-teal text-sm flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-teal animate-ping" />
        <span>compiling portfolio…</span>
      </div>
    </div>
  );
}
