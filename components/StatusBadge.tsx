import React from 'react';

interface StatusBadgeProps {
  status: 'Alive' | 'Dead' | 'unknown' | string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  let colorClass = 'bg-gray-500';
  let label = status;

  switch (status.toLowerCase()) {
    case 'alive':
      colorClass = 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]';
      break;
    case 'dead':
      colorClass = 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]';
      break;
    case 'unknown':
      colorClass = 'bg-gray-400';
      break;
  }

  return (
    <div className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${colorClass}`} />
      <span className="text-sm font-medium capitalize text-white">
        {label}
      </span>
    </div>
  );
};

export default StatusBadge;