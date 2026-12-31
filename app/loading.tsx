export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#09090D]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-purple-500/30 border-t-purple-400" />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
          Loading...
        </p>
      </div>
    </div>
  );
}
