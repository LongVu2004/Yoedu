import { Tag } from 'antd';
import type { TodayClassesItem } from '@/features/dashboard/types/today-classes-type';
import CardCustom from '@/shared/components/card/CardCustom';
import EmptyCustom from '@/shared/components/empty/EmptyCustom';

interface TodayClassesProps {
  data: TodayClassesItem[];
}

const TodayClasses: React.FC<TodayClassesProps> = ({ data }) => {
  return (
    <CardCustom title="Lớp học hôm nay" className="shadow-md h-full">
      <div className="flex flex-col gap-4">
        {data && data.length > 0 ? (
          data.map((item, index) => (
            <div key={index} className="flex justify-between items-start p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <div className="flex-1">
                <div className="font-semibold text-gray-800">{item.name}</div>
                <p className="text-xs text-gray-600 mt-1">Giáo viên: {item.teacher}</p>
                <p className="text-xs text-gray-600">Số học viên: {item.totalStudents}</p>
              </div>

              <Tag color="blue" className="self-start ml-2 whitespace-nowrap">
                {item.time}
              </Tag>
            </div>
          ))
        ) : (
          <EmptyCustom title="Không có lớp học hôm nay" />
        )}
      </div>
    </CardCustom>
  );
};

export default TodayClasses;
