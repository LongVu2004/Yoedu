import { Timeline } from 'antd';
import EmptyCustom from '@/shared/components/empty/EmptyCustom';
import { UserOutlined, ClockCircleOutlined } from '@ant-design/icons';
import CardCustom from '@/shared/components/card/CardCustom';
import { ActivityType } from '@/features/dashboard/constants/activity';
import type { RecentActivityItem } from '@/features/dashboard/types/recent-activity-type';
import { formatDate } from '@/shared/utils/date';

interface RecentActivityProps {
  data: RecentActivityItem[];
}

const activityConfig = {
  [ActivityType.STUDENT_CREATED]: {
    icon: <UserOutlined />,
    color: 'text-green-500',
  },
  [ActivityType.TEACHER_CREATED]: {
    icon: <UserOutlined />,
    color: 'text-blue-500',
  },
  [ActivityType.COURSE_CREATED]: {
    icon: <ClockCircleOutlined />,
    color: 'text-purple-500',
  },
  [ActivityType.STUDENT_ENROLLED]: {
    icon: <ClockCircleOutlined />,
    color: 'text-red-500',
  },
};

const RecentActivity: React.FC<RecentActivityProps> = ({ data }) => {
  return (
    <CardCustom title="Hoạt động gần đây" className="shadow-md h-full">
      {data && data.length > 0 ? (
        <Timeline
          items={data.map((item, index) => {
            const config = activityConfig[item.type];
            return {
              key: index,
              icon: <span className={`${config.color} text-lg`}>{config.icon}</span>,
              content: (
                <div className="pb-4">
                  <div className="font-semibold text-gray-800">{item.title}</div>
                  <div className="text-sm text-gray-600 mt-1">{item.message}</div>
                  <div className="text-xs text-gray-400 mt-2">{formatDate(item.date)}</div>
                </div>
              ),
            };
          })}
        />
      ) : (
        <EmptyCustom title="Không có hoạt động gần đây" />
      )}
    </CardCustom>
  );
};

export default RecentActivity;
