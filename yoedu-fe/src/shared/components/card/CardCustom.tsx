import { Card } from 'antd';
import React from 'react';

interface CardCustomProps {
  title?: string;
  children?: React.ReactNode;
  className?: string;
}

const CardCustom: React.FC<CardCustomProps> = ({ title, children, className }) => {
  return (
    <Card 
      title={title && <span className="font-semibold text-gray-800">{title}</span>} 
      className={`rounded-xl shadow-sm border border-gray-200 bg-white ${className}`}
    >
      {children}
    </Card>
  );
};

export default CardCustom;
