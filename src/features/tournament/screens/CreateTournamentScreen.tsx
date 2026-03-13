import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MainStackParamList } from '@/navigation/MainStack';
import { tournamentApi } from '@/api/tournament.api';
import { handleApiError } from '@/lib/handleApiError';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Toast from 'react-native-toast-message';
import { X } from 'lucide-react-native';

const steps = ['Thông tin', 'Cài đặt', 'Xem lại'];

const schema = z.object({
  name: z.string().min(3, 'Tên giải phải có ít nhất 3 ký tự').max(200),
  description: z.string().optional(),
  type: z.enum(['singles', 'doubles']),
  maxParticipants: z.number().min(4).max(128),
  location: z.string().optional(),
  startDate: z.string().min(1, 'Chọn ngày bắt đầu'),
});

type Form = z.infer<typeof schema>;
type Props = NativeStackScreenProps<MainStackParamList, 'CreateTournament'>;

export default function CreateTournamentScreen({ navigation }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const queryClient = useQueryClient();

  const { control, handleSubmit, watch, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'singles', maxParticipants: 16, startDate: '' },
  });

  const mutation = useMutation({
    mutationFn: (data: Form) => tournamentApi.create(data),
    onSuccess: ({ data }) => {
      Toast.show({ type: 'success', text1: 'Tạo giải đấu thành công!' });
      queryClient.invalidateQueries({ queryKey: ['tournaments'] });
      navigation.goBack();
    },
    onError: (error) => handleApiError(error, 'Không thể tạo giải đấu'),
  });

  const typeValue = watch('type');

  return (
    <View className="flex-1 bg-surface">
      {/* Header */}
      <View className="flex-row items-center justify-between pt-14 px-4 pb-4">
        <Text className="text-white text-xl font-bold">Tạo giải đấu</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <X size={24} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View className="flex-row px-4 mb-6 gap-2">
        {steps.map((_, i) => (
          <View
            key={i}
            className={`flex-1 h-1 rounded-full ${i <= currentStep ? 'bg-primary-500' : 'bg-surface-light'}`}
          />
        ))}
      </View>
      <Text className="px-4 text-gray-400 text-sm mb-4">
        Bước {currentStep + 1}: {steps[currentStep]}
      </Text>

      <ScrollView className="flex-1 px-4">
        {currentStep === 0 && (
          <View className="gap-2">
            <Controller control={control} name="name" render={({ field: { onChange, value } }) => (
              <Input label="Tên giải đấu *" placeholder="VD: Giải Pickleball Quận 1 2026" value={value} onChangeText={onChange} error={errors.name?.message} />
            )} />
            <Controller control={control} name="description" render={({ field: { onChange, value } }) => (
              <Input label="Mô tả" placeholder="Mô tả về giải đấu..." value={value} onChangeText={onChange} multiline numberOfLines={3} />
            )} />
            <Controller control={control} name="location" render={({ field: { onChange, value } }) => (
              <Input label="Địa điểm" placeholder="VD: Sân Pickleball ABC, Q1" value={value} onChangeText={onChange} />
            )} />
          </View>
        )}

        {currentStep === 1 && (
          <View className="gap-4">
            {/* Type Selector */}
            <View>
              <Text className="text-gray-300 text-sm font-medium mb-2">Loại giải</Text>
              <View className="flex-row gap-3">
                {(['singles', 'doubles'] as const).map((t) => (
                  <Controller key={t} control={control} name="type" render={({ field: { onChange } }) => (
                    <TouchableOpacity
                      onPress={() => onChange(t)}
                      className={`flex-1 py-3 rounded-xl items-center border ${typeValue === t ? 'bg-primary-500 border-primary-500' : 'bg-surface-light border-gray-700'}`}
                    >
                      <Text className={typeValue === t ? 'text-white font-semibold' : 'text-gray-400'}>
                        {t === 'singles' ? '🎾 Đơn' : '👥 Đôi'}
                      </Text>
                    </TouchableOpacity>
                  )} />
                ))}
              </View>
            </View>

            <Controller control={control} name="maxParticipants" render={({ field: { onChange, value } }) => (
              <Input label="Số người tối đa" keyboardType="number-pad" value={String(value)} onChangeText={(t) => onChange(parseInt(t) || 16)} error={errors.maxParticipants?.message} />
            )} />
            <Controller control={control} name="startDate" render={({ field: { onChange, value } }) => (
              <Input label="Ngày bắt đầu (YYYY-MM-DD)" placeholder="2026-04-01" value={value} onChangeText={onChange} error={errors.startDate?.message} />
            )} />
          </View>
        )}

        {currentStep === 2 && (
          <View className="bg-surface-light rounded-xl p-4 gap-3">
            <Text className="text-white font-bold text-lg">Xác nhận thông tin</Text>
            <Text className="text-gray-400 text-sm">Kiểm tra thông tin giải đấu trước khi tạo.</Text>
          </View>
        )}
      </ScrollView>

      {/* Navigation Buttons */}
      <View className="px-4 pb-8 flex-row gap-3">
        {currentStep > 0 && (
          <Button
            title="Quay lại"
            variant="outline"
            onPress={() => setCurrentStep((s) => s - 1)}
            style={{ flex: 1 }}
          />
        )}
        {currentStep < steps.length - 1 ? (
          <Button
            title="Tiếp theo"
            onPress={() => setCurrentStep((s) => s + 1)}
            style={{ flex: 1 }}
          />
        ) : (
          <Button
            title="Tạo giải đấu"
            onPress={handleSubmit((d) => mutation.mutate(d))}
            isLoading={mutation.isPending}
            style={{ flex: 1 }}
          />
        )}
      </View>
    </View>
  );
}
