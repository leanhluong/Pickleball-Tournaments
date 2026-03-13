 import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Zap } from "lucide-react";
import { useLogin, useFacebookLogin, useGoogleLogin } from "@/hooks/useAuth";
import { toast } from "sonner";
import { openGoogleAuth, openFacebookAuth, initGoogleAuth, initFacebookAuth } from "@/lib/oauth";
import { ForgotPasswordDialog } from "@/components/ForgotPasswordDialog";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);

  const loginMutation = useLogin();
  const googleLoginMutation = useGoogleLogin();
  const fbLoginMutation = useFacebookLogin();

  useEffect(() => {
    // Initialize OAuth SDKs
    initGoogleAuth();
    initFacebookAuth();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ email, password });
  };

  const handleGoogleLogin = async () => {
    try {
      const idToken = await openGoogleAuth();
      googleLoginMutation.mutate({ idToken });
    } catch (error) {
      toast.error(`Đăng nhập Google thất bại: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      const accessToken = await openFacebookAuth();
      fbLoginMutation.mutate({ accessToken });
    } catch (error) {
      toast.error(`Đăng nhập Facebook thất bại: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const loading = loginMutation.isPending || googleLoginMutation.isPending || fbLoginMutation.isPending;
  const error = loginMutation.error as { response?: { data?: { message?: string } } } | null;
  const errorMsg = error?.response?.data?.message ?? (error ? "Email hoặc mật khẩu không đúng." : "");

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left side - Image */}
      <div
        className="hidden lg:flex lg:w-1/2 relative bg-green-800"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1761644695629-7227bba59fc4?w=900&fit=crop)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-green-900/60" />
        <div className="relative z-10 flex flex-col justify-end p-12 text-white">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold">Pickleball Vietnam</div>
              <div className="text-green-300 text-sm">Cộng đồng Pickleball #1</div>
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-3">
            Kết nối, thi đấu, <br />
            và vui vẻ cùng nhau.
          </h2>
          <p className="text-green-200 text-sm leading-relaxed max-w-sm">
            Tham gia hàng nghìn tay vợt trên toàn Việt Nam. Tạo giải đấu, tìm
            đối thủ, và theo dõi hành trình của bạn.
          </p>
          <div className="flex gap-6 mt-8">
            {[
              ["500+", "Người chơi"],
              ["120+", "Giải đấu"],
              ["2000+", "Trận đấu"],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="text-2xl font-bold">{num}</div>
                <div className="text-green-300 text-xs">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-background">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-green-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-green-700 font-bold">Pickleball VN</span>
          </div>

          <h1 className="text-foreground mb-1">Đăng nhập</h1>
          <p className="text-muted-foreground text-sm mb-8">
            Chào mừng trở lại! Vui lòng nhập thông tin đăng nhập.
          </p>

          {/* Social Buttons */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 border border-border rounded-xl py-2.5 text-sm text-foreground hover:bg-accent transition-colors disabled:opacity-60"
            >
              {googleLoginMutation.isPending ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              )}
              Google
            </button>
            <button
              onClick={handleFacebookLogin}
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 border border-border rounded-xl py-2.5 text-sm text-foreground hover:bg-accent transition-colors disabled:opacity-60"
            >
              {fbLoginMutation.isPending ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              )}
              Facebook
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-muted-foreground text-xs">hoặc</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {errorMsg && (
            <div className="bg-destructive/10 border border-destructive/30 text-destructive text-sm px-4 py-3 rounded-xl mb-4">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="player@example.com"
                  className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Mật khẩu
                </label>
                <button
                  type="button"
                  onClick={() => setForgotPasswordOpen(true)}
                  className="text-xs text-green-600 hover:underline font-medium"
                >
                  Quên mật khẩu?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 border border-border rounded-xl text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-green-700 active:bg-green-800 transition-colors disabled:opacity-60"
            >
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Chưa có tài khoản?{" "}
            <Link to="/register" className="text-green-600 font-medium hover:underline">
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>

      {/* Forgot Password Dialog */}
      <ForgotPasswordDialog
        isOpen={forgotPasswordOpen}
        onClose={() => setForgotPasswordOpen(false)}
      />
    </div>
  );
}
