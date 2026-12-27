import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: 'green' | 'purple' | 'blue' | 'amber';
  badge?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = 'green',
  badge,
}) => {
  const variantStyles = {
    green: {
      bg: 'bg-agri-50/60',
      border: 'border-agri-200/80',
      iconBg: 'bg-agri-100 text-agri-700',
      text: 'text-agri-900',
    },
    purple: {
      bg: 'bg-quantum-50/60',
      border: 'border-quantum-200/80',
      iconBg: 'bg-quantum-100 text-quantum-700',
      text: 'text-quantum-900',
    },
    blue: {
      bg: 'bg-blue-50/60',
      border: 'border-blue-200/80',
      iconBg: 'bg-blue-100 text-blue-700',
      text: 'text-blue-900',
    },
    amber: {
      bg: 'bg-amber-50/60',
      border: 'border-amber-200/80',
      iconBg: 'bg-amber-100 text-amber-700',
      text: 'text-amber-900',
    },
  }[variant];

  return (
    <div className={`p-5 rounded-2xl border ${variantStyles.border} ${variantStyles.bg} bg-white shadow-xs hover:shadow-md transition-shadow relative overflow-hidden`}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </span>
          <div className="flex items-baseline space-x-2">
            <h3 className={`text-2xl font-bold tracking-tight ${variantStyles.text}`}>
              {value}
            </h3>
            {badge && (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 shadow-2xs">
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-slate-500 font-medium pt-1">
              {subtitle}
            </p>
          )}
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${variantStyles.iconBg}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};
