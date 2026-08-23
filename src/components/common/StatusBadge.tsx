import React from 'react';
import { CaseStatus } from '../../types';
import { CheckCircle2, Clock, AlertTriangle, FileCheck, ShieldCheck } from 'lucide-react';

interface StatusBadgeProps {
  status: CaseStatus;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getStyles = () => {
    switch (status) {
      case 'Approved':
        return {
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" />,
          label: 'Doctor Approved'
        };
      case 'Completed':
        return {
          bg: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-blue-600" />,
          label: 'AI Completed'
        };
      case 'Processing':
        return {
          bg: 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse',
          icon: <Clock className="w-3.5 h-3.5 mr-1 text-amber-600" />,
          label: 'Processing'
        };
      case 'Review Required':
        return {
          bg: 'bg-rose-50 text-rose-700 border-rose-200',
          icon: <AlertTriangle className="w-3.5 h-3.5 mr-1 text-rose-600" />,
          label: 'Review Required'
        };
      case 'Draft':
      default:
        return {
          bg: 'bg-slate-50 text-slate-700 border-slate-200',
          icon: <FileCheck className="w-3.5 h-3.5 mr-1 text-slate-500" />,
          label: 'Draft Scan'
        };
    }
  };

  const { bg, icon, label } = getStyles();
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : size === 'lg' ? 'px-3 py-1.5 text-sm font-medium' : 'px-2.5 py-1 text-xs font-medium';

  return (
    <span
      id={`status-badge-${status.toLowerCase().replace(/\s+/g, '-')}`}
      className={`inline-flex items-center rounded-full border ${bg} ${sizeClasses} transition-all duration-150 whitespace-nowrap`}
    >
      {icon}
      {label}
    </span>
  );
};
