import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '@/navigation/AuthStack';
import { authApi } from '@/api/auth.api';
import { useAuthStore } from '@/stores/auth.store';
import { handleApiError } from '@/lib/handleApiError';
import PageLayout from '@/components/layout/PageLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Toast from 'react-native-toast-message';

const loginSchema = z.object({
  email: z.string().email('Email không hợp lệ'),
  password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
});
type LoginForm = z.infer<typeof loginSchema>;

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { setTokens, setUser } = useAuthStore();

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const loginMutation = useMutation({
    mutationFn: (data: LoginForm) => authApi.login(data),
    onSuccess: ({ data }) => {
      const { accessToken, refreshToken, user } = data.data;
      setTokens(accessToken, refreshToken);
      setUser(user);
      Toast.show({ type: 'success', text1: `Chào mừng, ${user.fullName}!` });
    },
    onError: (error) => {
      const fieldErrors = handleApiError(error, 'Đăng nhập thất bại');
      if (fieldErrors) {
        Object.entries(fieldErrors).forEach(([field, messages]) => {
          setError(field as keyof LoginForm, {
            message: (messages as string[])[0],
          });
        });
      }
    },
  });

  const onSubmit = (data: LoginForm) => loginMutation.mutate(data);

  return (
    <PageLayout withKeyboard withScroll>
      {/* Header */}
      <View className="pt-16 pb-10 items-center">
        <Text className="text-4xl font-bold text-primary-500">🏓 AppPick</Text>
        <Text className="text-gray-400 mt-2 text-base">
          Nền tảng Pickleball hàng đầu
        </Text>
      </View>

      {/* Form */}
      <View className="gap-2">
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

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Mật khẩu"
              placeholder="••••••••"
              isPassword
              value={value}
              onChangeText={onChange}
              error={errors.password?.message}
            />
          )}
        />

        <TouchableOpacity
          onPress={() => navigation.navigate('ForgotPassword')}
          className="self-end -mt-2 mb-2"
        >
          <Text className="text-primary-400 text-sm">Quên mật khẩu?</Text>
        </TouchableOpacity>

        <Button
          title="Đăng nhập"
          onPress={handleSubmit(onSubmit)}
          isLoading={loginMutation.isPending}
          size="lg"
        />
      </View>

      {/* Footer */}
      <View className="mt-6 flex-row justify-center">
        <Text className="text-gray-400">Chưa có tài khoản? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text className="text-primary-400 font-semibold">Đăng ký</Text>
        </TouchableOpacity>
      </View>
    </PageLayout>
  );
}
