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

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Tên phải có ít nhất 2 ký tự'),
    username: z
      .string()
      .min(3, 'Username phải có ít nhất 3 ký tự')
      .regex(/^[a-zA-Z0-9_]+$/, 'Username chỉ dùng chữ, số hoặc _'),
    email: z.email('Email không hợp lệ'),
    password: z.string().min(6, 'Mật khẩu tối thiểu 6 ký tự'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu không khớp',
    path: ['confirmPassword'],
  });

type RegisterForm = z.infer<typeof registerSchema>;
type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterForm>({ resolver: zodResolver(registerSchema) });

  const mutation = useMutation({
    mutationFn: ({ fullName, username, email, password }: RegisterForm) =>
      authApi.register({ fullName, username, email, password }),
    onSuccess: (_, { email }) => {
      Toast.show({ type: 'success', text1: 'Đăng ký thành công! Vui lòng xác thực email.' });
      navigation.navigate('VerifyEmail', { email });
    },
    onError: (error) => {
      const fieldErrors = handleApiError(error, 'Đăng ký thất bại');
      if (fieldErrors) {
        Object.entries(fieldErrors).forEach(([field, messages]) => {
          setError(field as keyof RegisterForm, { message: (messages as string[])[0] });
        });
      }
    },
  });

  return (
    <PageLayout withKeyboard withScroll>
      <View className="pt-12 pb-6">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mb-4">
          <Text className="text-primary-400">← Quay lại</Text>
        </TouchableOpacity>
        <Text className="text-3xl font-bold text-white">Tạo tài khoản</Text>
        <Text className="text-gray-400 mt-1">Tham gia cộng đồng Pickleball</Text>
      </View>

      <View className="gap-2">
        <Controller control={control} name="fullName" render={({ field: { onChange, value } }) => (
          <Input label="Họ và tên" placeholder="Nguyễn Văn A" value={value} onChangeText={onChange} error={errors.fullName?.message} />
        )} />
        <Controller control={control} name="username" render={({ field: { onChange, value } }) => (
          <Input label="Username" placeholder="nguyen_van_a" autoCapitalize="none" value={value} onChangeText={onChange} error={errors.username?.message} />
        )} />
        <Controller control={control} name="email" render={({ field: { onChange, value } }) => (
          <Input label="Email" placeholder="example@email.com" keyboardType="email-address" autoCapitalize="none" value={value} onChangeText={onChange} error={errors.email?.message} />
        )} />
        <Controller control={control} name="password" render={({ field: { onChange, value } }) => (
          <Input label="Mật khẩu" placeholder="••••••••" isPassword value={value} onChangeText={onChange} error={errors.password?.message} />
        )} />
        <Controller control={control} name="confirmPassword" render={({ field: { onChange, value } }) => (
          <Input label="Xác nhận mật khẩu" placeholder="••••••••" isPassword value={value} onChangeText={onChange} error={errors.confirmPassword?.message} />
        )} />

        <Button title="Đăng ký" onPress={handleSubmit((d) => mutation.mutate(d))} isLoading={mutation.isPending} size="lg" className="mt-2" />
      </View>

      <View className="mt-6 flex-row justify-center">
        <Text className="text-gray-400">Đã có tài khoản? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text className="text-primary-400 font-semibold">Đăng nhập</Text>
        </TouchableOpacity>
      </View>
    </PageLayout>
  );
}
