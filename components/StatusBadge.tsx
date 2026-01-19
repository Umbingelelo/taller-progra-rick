import React from 'react';

interface StatusBadgeProps {
  status: 'Alive' | 'Dead' | 'unknown' | string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  let color = 'bg-gray-400';
  let glow = '';

  switch (status.toLowerCase()) {
    case 'alive':
      color = 'bg-green-500';
      glow = 'shadow-[0_0_10px_rgba(34,197,94,0.6)]';
      break;
    case 'dead':
      color = 'bg-red-500';
      glow = 'shadow-[0_0_10px_rgba(239,68,68,0.6)]';
      break;
    case 'unknown':
      color = 'bg-gray-400';
      break;
  }

  return (
    <div className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${color} ${glow}`} />
      <span className="text-sm font-semibold capitalize text-white tracking-wide">
        {status}
      </span>
    </div>
  );
};

export default StatusBadge;