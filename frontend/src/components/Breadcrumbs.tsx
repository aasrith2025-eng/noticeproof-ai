import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-[13px] text-[#64748B]">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <div key={`${item.label}-${index}`} className="flex items-center gap-1.5 min-w-0">
            {index > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className="hover:text-[#1E293B] transition-colors truncate focus-visible:outline-2 focus-visible:outline-[#6366F1] rounded"
              >
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? 'font-medium text-[#1E293B] truncate' : 'truncate'}>
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
