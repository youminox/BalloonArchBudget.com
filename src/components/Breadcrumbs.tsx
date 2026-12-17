import Link from "next/link";

export interface CrumbItem {
  name: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: CrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-[#6b6b66]">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-[#0A0A0A] font-medium">
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.name}-${idx}`} className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="text-[#b5b5ae]">
                /
              </span>
              {isLast || !item.href ? (
                <span className="font-semibold text-[#0A0A0A] line-clamp-1">{item.name}</span>
              ) : (
                <Link href={item.href} className="hover:text-[#0028D8] font-medium">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
