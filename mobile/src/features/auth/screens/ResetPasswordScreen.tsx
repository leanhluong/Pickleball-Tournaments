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

const schema = z
  .object({
    newPassword: z.string().min(6, 'Mật khẩu tối thiểu 6 ký tự'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Mật khẩu không khớp',
    path: ['confirmPassword'],
  });

type Form = z.infer<typeof schema>;
type Props = NativeStackScreenProps<AuthStackParamList, 'ResetPassword'>;

export default function ResetPasswordScreen({ navigation, route }: Props) {
  const { email, token } = route.params;
  const { control, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: ({ newPassword }: Form) =>
      authApi.resetPassword({ email, token, newPassword }),
    onSuccess: () => {
      Toast.show({ type: 'success', text1: 'Đặt lại mật khẩu thành công!' });
      navigation.navigate('Login');
    },
    onError: (error) => handleApiError(error, 'Không thể đổi mật khẩu'),
  });

  return (
    <PageLayout withKeyboard>
      <View className="pt-12 pb-8">
        <Text className="text-3xl font-bold text-white">Đặt lại mật khẩu</Text>
        <Text className="text-gray-400 mt-2">Nhập mật khẩu mới của bạn</Text>
      </View>

      <Controller control={control} name="newPassword" render={({ field: { onChange, value } }) => (
        <Input label="Mật khẩu mới" placeholder="••••••••" isPassword value={value} onChangeText={onChange} error={errors.newPassword?.message} />
      )} />
      <Controller control={control} name="confirmPassword" render={({ field: { onChange, value } }) => (
        <Input label="Xác nhận mật khẩu" placeholder="••••••••" isPassword value={value} onChangeText={onChange} error={errors.confirmPassword?.message} />
      )} />

      <Button title="Xác nhận" onPress={handleSubmit((d) => mutation.mutate(d))} isLoading={mutation.isPending} size="lg" className="mt-4" />
    </PageLayout>
  );
}
