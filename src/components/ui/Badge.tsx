import React from 'react';
import { View, Text } from 'react-native';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral';
}

const variantStyles = {
  primary: { container: 'bg-primary-500/20', text: 'text-primary-400' },
  success: { container: 'bg-green-500/20', text: 'text-green-400' },
  warning: { container: 'bg-yellow-500/20', text: 'text-yellow-400' },
  danger: { container: 'bg-red-500/20', text: 'text-red-400' },
  neutral: { container: 'bg-gray-500/20', text: 'text-gray-400' },
};

export default function Badge({ label, variant = 'neutral' }: BadgeProps) {
  const { container, text } = variantStyles[variant];
  return (
    <View className={`px-2 py-0.5 rounded-full ${container}`}>
      <Text className={`text-xs font-medium ${text}`}>{label}</Text>
    </View>
  );
}
