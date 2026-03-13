import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AlertCircle, RefreshCw } from 'lucide-react-native';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  message = 'Không thể tải dữ liệu',
  onRetry,
}: ErrorStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8">
      <AlertCircle size={48} color="#EF4444" />
      <Text className="text-white text-lg font-semibold mt-4 text-center">
        {message}
      </Text>
      {onRetry && (
        <TouchableOpacity
          onPress={onRetry}
          className="mt-6 flex-row items-center gap-2 bg-primary-500 px-5 py-3 rounded-xl"
          activeOpacity={0.8}
        >
          <RefreshCw size={18} color="#fff" />
          <Text className="text-white font-semibold">Thử lại</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
