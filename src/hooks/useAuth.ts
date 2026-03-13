import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import * as authService from '@/api/auth.service';
import * as userService from '@/api/user.service';
import { useAuthStore } from '@/stores/auth.store';
import type {
  RegisterRequest,
  LoginRequest,
  ChangePasswordRequest,
  VerifyEmailRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  GoogleLoginRequest,
  FacebookLoginRequest,
} from '@/types/auth.types';

export const useLogin = () => {
  const setTokens = useAuthStore(s => s.setTokens);
  const setUser = useAuthStore(s => s.setUser);
  const navigate = useNavigate();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const res = await authService.login(data);
      setTokens(res.accessToken, res.refreshToken);
      setUser(res.user);
      // Gọi API /users/me để lấy full profile
      await qc.prefetchQuery({
        queryKey: ['my-profile'],
        queryFn: () => userService.getMyProfile(),
      });
      return res;
    },
    onSuccess: () => {
      navigate('/home');
    },
    onError: () => {
      toast.error('Email hoặc mật khẩu không đúng');
    },
  });
};

export const useRegister = () => {
  const setTokens = useAuthStore(s => s.setTokens);
  const setUser = useAuthStore(s => s.setUser);
  const navigate = useNavigate();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: RegisterRequest) => {
      const res = await authService.register(data);
      setTokens(res.accessToken, res.refreshToken);
      setUser(res.user);
      await qc.prefetchQuery({
        queryKey: ['my-profile'],
        queryFn: () => userService.getMyProfile(),
      });
      return res;
    },
    onSuccess: () => {
      navigate('/home');
    },
    onError: () => {
      toast.error('Đăng ký thất bại. Email có thể đã được sử dụng.');
    },
  });
};

export const useGoogleLogin = () => {
  const setTokens = useAuthStore(s => s.setTokens);
  const setUser = useAuthStore(s => s.setUser);
  const navigate = useNavigate();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: GoogleLoginRequest) => {
      const res = await authService.googleLogin(data);
      setTokens(res.accessToken, res.refreshToken);
      setUser(res.user);
      await qc.prefetchQuery({
        queryKey: ['my-profile'],
        queryFn: () => userService.getMyProfile(),
      });
      return res;
    },
    onSuccess: () => {
      navigate('/home');
    },
    onError: () => {
      toast.error('Đăng nhập Google thất bại');
    },
  });
};

export const useFacebookLogin = () => {
  const setTokens = useAuthStore(s => s.setTokens);
  const setUser = useAuthStore(s => s.setUser);
  const navigate = useNavigate();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (data: FacebookLoginRequest) => {
      const res = await authService.facebookLogin(data);
      setTokens(res.accessToken, res.refreshToken);
      setUser(res.user);
      await qc.prefetchQuery({
        queryKey: ['my-profile'],
        queryFn: () => userService.getMyProfile(),
      });
      return res;
    },
    onSuccess: () => {
      navigate('/home');
    },
    onError: () => {
      toast.error('Đăng nhập Facebook thất bại');
    },
  });
};

export const useChangePassword = () => {
  const setTokens = useAuthStore(s => s.setTokens);

  return useMutation({
    mutationFn: (data: ChangePasswordRequest) => authService.changePassword(data),
    onSuccess: (res) => {
      setTokens(res.accessToken, res.refreshToken);
      toast.success('Đổi mật khẩu thành công');
    },
    onError: () => {
      toast.error('Mật khẩu hiện tại không đúng');
    },
  });
};

export const useSendVerification = () => {
  return useMutation({
    mutationFn: () => authService.sendVerification(),
    onSuccess: () => {
      toast.success('OTP đã được gửi đến email của bạn');
    },
    onError: () => {
      toast.error('Không thể gửi OTP. Vui lòng thử lại sau.');
    },
  });
};

export const useVerifyEmail = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: VerifyEmailRequest) => authService.verifyEmail(data),
    onSuccess: () => {
      toast.success('Xác thực email thành công!');
      qc.invalidateQueries({ queryKey: ['my-profile'] });
    },
    onError: () => {
      toast.error('OTP không hợp lệ hoặc đã hết hạn');
    },
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (data: ForgotPasswordRequest) => authService.forgotPassword(data),
    onSuccess: () => {
      toast.success('OTP đặt lại mật khẩu đã được gửi đến email');
    },
    onError: () => {
      toast.error('Không thể gửi OTP. Vui lòng thử lại.');
    },
  });
};

export const useResetPassword = () => {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (data: ResetPasswordRequest) => authService.resetPassword(data),
    onSuccess: () => {
      toast.success('Đặt lại mật khẩu thành công. Vui lòng đăng nhập lại.');
      navigate('/login');
    },
    onError: () => {
      toast.error('OTP không hợp lệ hoặc đã hết hạn');
    },
  });
};

export const useLogout = () => {
  const navigate = useNavigate();
  const logout = useAuthStore(s => s.logout);

  return () => {
    logout();
    navigate('/login');
    toast.success('Đăng xuất thành công');
  };
};
