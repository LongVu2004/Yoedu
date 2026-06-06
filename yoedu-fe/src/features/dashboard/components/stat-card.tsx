import CardCustom from '@/shared/components/card/CardCustom';
import type { Stat } from '@/features/dashboard/types/start-data-type';

const StatCard: React.FC<Stat> = ({ title, value, extra, color }) => {
  return (
    <CardCustom className="shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-600 text-sm font-medium">{title}</span>
          <div 
            className="w-3 h-3 rounded-full" 
            style={{ backgroundColor: color }}
          />
        </div>

        <span className="text-3xl font-bold" style={{ color }}>
          {value}
        </span>

        {extra && <span className="text-xs text-gray-400 font-medium">{extra}</span>}
      </div>
    </CardCustom>
  );
};

export default StatCard;
