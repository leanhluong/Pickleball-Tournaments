import React, { useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useMutation } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '@/navigation/AuthStack';
import { authApi } from '@/api/auth.api';
import { useAuthStore } from '@/stores/auth.store';
import { handleApiError } from '@/lib/handleApiError';
import PageLayout from '@/components/layout/PageLayout';
import Button from '@/components/ui/Button';
import Toast from 'react-native-toast-message';

type Props = NativeStackScreenProps<AuthStackParamList, 'VerifyEmail'>;

export default function VerifyEmailScreen({ navigation, route }: Props) {
  const { email } = route.params;
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<TextInput[]>([]);
  const { setTokens, setUser } = useAuthStore();

  const verifyMutation = useMutation({
    mutationFn: () => authApi.verifyEmail({ email, otp: otp.join('') }),
    onSuccess: ({ data }) => {
      Toast.show({ type: 'success', text1: 'Email đã được xác thực!' });
      // If BE returns tokens after verify, set them
      const responseData = data as any;
      if (responseData.data) {
        const { accessToken, refreshToken, user } = responseData.data;
        if (accessToken) setTokens(accessToken, refreshToken);
        if (user) setUser(user);
      }
      navigation.navigate('Login');
    },
    onError: (error) => handleApiError(error, 'Mã OTP không đúng'),
  });

  const resendMutation = useMutation({
    mutationFn: () => authApi.resendVerification(email),
    onSuccess: () => Toast.show({ type: 'success', text1: 'Đã gửi lại mã OTP' }),
    onError: (error) => handleApiError(error),
  });

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text.slice(-1);
    setOtp(newOtp);
    if (text && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <PageLayout withKeyboard>
      <View className="pt-12 pb-8">
        <Text className="text-3xl font-bold text-white">Xác thực Email</Text>
        <Text className="text-gray-400 mt-2">
          Nhập mã 6 số đã gửi đến{'\n'}
          <Text className="text-primary-400">{email}</Text>
        </Text>
      </View>

      {/* OTP Inputs */}
      <View className="flex-row justify-between mb-8">
        {otp.map((digit, i) => (
          <TextInput
            key={i}
            ref={(ref) => { if (ref) inputRefs.current[i] = ref; }}
            className="w-12 h-14 bg-surface-light rounded-xl text-white text-2xl font-bold text-center border border-gray-700 focus:border-primary-500"
            maxLength={1}
            keyboardType="number-pad"
            value={digit}
            onChangeText={(text) => handleChange(text, i)}
            onKeyPress={({ nativeEvent: { key } }) => handleKeyPress(key, i)}
          />
        ))}
      </View>

      <Button
        title="Xác thực"
        onPress={() => verifyMutation.mutate()}
        isLoading={verifyMutation.isPending}
        disabled={otp.join('').length !== 6}
        size="lg"
      />

      <View className="mt-6 flex-row justify-center items-center">
        <Text className="text-gray-400">Không nhận được mã? </Text>
        <TouchableOpacity onPress={() => resendMutation.mutate()}>
          <Text className="text-primary-400 font-semibold">Gửi lại</Text>
        </TouchableOpacity>
      </View>
    </PageLayout>
  );
}
