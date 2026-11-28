import React from 'react';
import { Clock } from 'lucide-react';

interface AwaitingApiNoticeProps {
  title: string;
  description: string;
  plannedItems?: string[];
}

export function AwaitingApiNotice({
  title,
  description,
  plannedItems,
}: AwaitingApiNoticeProps) {
  return (
    <div className="bg-[#FFF1E7] border border-[#F2C9AF] rounded-xl p-6">
      <div className="flex items-start gap-3.5">
        <div className="w-9 h-9 rounded-lg bg-white border border-[#F2C9AF] flex items-center justify-center shrink-0 text-[#C94F0A]">
          <Clock className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className="font-display text-base font-semibold text-[#171717]">
              {title}
            </h3>
            <span className="text-xs font-medium text-[#C94F0A]">
              · Awaiting backend API implementation
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[#5C5852] leading-relaxed">
            {description}
          </p>
          {plannedItems && plannedItems.length > 0 && (
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#171717]">
              {plannedItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#C94F0A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
