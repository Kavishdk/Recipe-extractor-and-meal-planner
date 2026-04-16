interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
      <div className="font-semibold text-[1.1rem] text-slate-800">
        {title}
      </div>
    </header>
  );
}
