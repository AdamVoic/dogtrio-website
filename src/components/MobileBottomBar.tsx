import { Phone, Calendar } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface MobileBottomBarProps {
  onBookClick: () => void;
}

export function MobileBottomBar({ onBookClick }: MobileBottomBarProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E7DCCB]/20 bg-[#182631]/98 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid h-[56px] grid-cols-2 divide-x divide-[#E7DCCB]/18">
        <a
          href={BUSINESS.phone.href}
          className="inline-flex h-full items-center justify-center gap-2 text-[0.875rem] font-medium text-[#F8F5EF] transition-colors active:bg-[#243644]"
        >
          <Phone className="h-4 w-4 text-[#B99B69]" strokeWidth={1.7} aria-hidden="true" />
          <span>Skambinti</span>
        </a>
        <button
          type="button"
          onClick={onBookClick}
          className="inline-flex h-full cursor-pointer items-center justify-center gap-2 bg-[#B99B69] text-[0.875rem] font-semibold text-[#182631] transition-colors active:bg-[#a98d5d]"
        >
          <Calendar className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          <span>Registruotis</span>
        </button>
      </div>
    </div>
  );
}
