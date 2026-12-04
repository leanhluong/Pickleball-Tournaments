import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '@/navigation/AuthStack';
import { authApi } from '@/api/auth.api';
import { handleApiError } from '@/lib/handleApiError';
import PageLayout from '@/components/layout/PageLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Toast from 'react-native-toast-message';

const schema = z.object({ email: z.email('Email không hợp lệ') });
type Form = z.infer<typeof schema>;
type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export default function ForgotPasswordScreen({ navigation }: Props) {
  const { control, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: ({ email }: Form) => authApi.forgotPassword(email),
    onSuccess: () => {
      Toast.show({ type: 'success', text1: 'Đã gửi link đặt lại mật khẩu đến email của bạn.' });
      navigation.goBack();
    },
    onError: (error) => handleApiError(error, 'Không thể gửi email'),
  });

  return (
    <PageLayout withKeyboard>
      <View className="pt-12 pb-8">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mb-4">
          <Text className="text-primary-400">← Quay lại</Text>
        </TouchableOpacity>
        <Text className="text-3xl font-bold text-white">Quên mật khẩu</Text>
        <Text className="text-gray-400 mt-2">
          Nhập email để nhận link đặt lại mật khẩu
        </Text>
      </View>

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Email"
            placeholder="example@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={value}
            onChangeText={onChange}
            error={errors.email?.message}
          />
        )}
      />

      <Button
        title="Gửi link đặt lại"
        onPress={handleSubmit((d) => mutation.mutate(d))}
        isLoading={mutation.isPending}
        size="lg"
        className="mt-4"
      />
    </PageLayout>
  );
}
