import { Flex, Space, Tag, Typography, Button } from 'antd';\nimport { CameraOutlined } from '@ant-design/icons';\nimport { memo, useCallback } from 'react';\n\nimport CardCustom from '@/shared/components/card/CardCustom';\nimport { useAppSelector } from '@/app/redux/hooks';\nimport UserAvatar from '@/shared/components/avatar/UserAvatar';\n\nconst { Title, Text } = Typography;\n\nconst ProfileHeader = memo(() => {
  const { user } = useAppSelector((state) => state.auth);

  if (!user) return null;

  return (
    <CardCustom>
      <Flex align="center" gap={20}>
        <UserAvatar />

        <Flex vertical gap={4}>
          <Title level={3} className="mb-0!">
            {user.fullName}
          </Title>

          <Space>
            <Tag color="blue">{user.role}</Tag>

            <Tag color="green">{user.status}</Tag>
          </Space>

          <Text type="secondary">{user.email}</Text>
        </Flex>
      </Flex>
    </CardCustom>
  );
};

export default ProfileHeader;
