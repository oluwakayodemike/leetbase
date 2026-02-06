export function NotYCBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-sm text-foreground hover:bg-muted/50 transition-colors cursor-pointer">
      <div className="flex bg-[#F26522] w-5 h-5 items-center justify-center rounded-[2px]">
        <span className="text-white font-bold text-[10px] font-sans">Y</span>
      </div>
      <span className="text-xs font-medium text-muted-foreground">
        Not backed by Y Combinator
      </span>
    </div>
  );
}
