interface AvatarCategoryTab {
  key: string;
  label: string;
  icon: string;
  count?: number;
}

interface AvatarCategoryTabsProps {
  categories: AvatarCategoryTab[];
  activeKey: string;
  onChange: (key: string) => void;
}

export default function AvatarCategoryTabs({
  categories,
  activeKey,
  onChange,
}: AvatarCategoryTabsProps) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-5">
      {categories.map((category) => {
        const active = category.key === activeKey;

        return (
          <button
            key={category.key}
            onClick={() => onChange(category.key)}
            className="rounded-[1.35rem] border px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
            style={active
              ? {
                  borderColor: 'rgba(168,85,247,0.3)',
                  background: 'linear-gradient(135deg, rgba(168,85,247,0.18), rgba(34,211,238,0.12))',
                  boxShadow: '0 18px 32px rgba(0,0,0,0.24), inset 0 0 0 1px rgba(255,255,255,0.05)',
                }
              : {
                  borderColor: 'rgba(59,30,104,0.88)',
                  background: 'linear-gradient(180deg, rgba(26,11,60,0.92), rgba(36,18,77,0.88))',
                }}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-[1rem] text-base font-black"
                style={active
                  ? { background: 'rgba(255,255,255,0.12)', color: '#F9FAFB' }
                  : { background: 'rgba(26,11,60,0.92)', color: '#CBD5E1' }}
              >
                {category.icon}
              </span>
              {typeof category.count === 'number' && (
                <span
                  className="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]"
                  style={active
                    ? { background: 'rgba(249,250,251,0.12)', color: '#F5E8FF' }
                    : { background: 'rgba(26,11,60,0.82)', color: '#D1D5DB' }}
                >
                  {category.count}
                </span>
              )}
            </div>
            <p className="mt-3 text-sm font-black tracking-tight text-text-primary">{category.label}</p>
          </button>
        );
      })}
    </div>
  );
}
