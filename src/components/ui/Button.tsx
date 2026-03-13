import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  TouchableOpacityProps,
} from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export default function Button({
  title,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const baseStyle =
    'flex-row items-center justify-center rounded-xl font-semibold';

  const variantStyle = {
    primary: 'bg-primary-500 active:bg-primary-700',
    outline: 'border border-primary-500 bg-transparent',
    ghost: 'bg-transparent',
    danger: 'bg-red-600 active:bg-red-800',
  }[variant];

  const sizeStyle = {
    sm: 'px-3 py-2',
    md: 'px-5 py-3',
    lg: 'px-6 py-4',
  }[size];

  const textStyle = {
    primary: 'text-white',
    outline: 'text-primary-500',
    ghost: 'text-primary-400',
    danger: 'text-white',
  }[variant];

  const textSize = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  }[size];

  return (
    <TouchableOpacity
      className={`${baseStyle} ${variantStyle} ${sizeStyle} ${disabled || isLoading ? 'opacity-50' : ''}`}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator
          color={variant === 'outline' || variant === 'ghost' ? '#4F7CFF' : '#fff'}
          size="small"
        />
      ) : (
        <Text className={`${textStyle} ${textSize} font-semibold`}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}
