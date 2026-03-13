import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { Button } from '@/components/ui/button';

type ThemeToggleVariant = 'icon' | 'full';

interface ThemeToggleProps {
  variant?: ThemeToggleVariant;
  className?: string;
}

export function ThemeToggle({ variant = 'icon', className }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();

  const cycle = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  const Icon =
    theme === 'light' ? Sun :
    theme === 'dark' ? Moon :
    Monitor;

  const label =
    theme === 'light' ? 'Sáng' :
    theme === 'dark' ? 'Tối' :
    'Hệ thống';

  if (variant === 'full') {
    return (
      <button
        onClick={cycle}
        className={`flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors ${className}`}
        title="Chuyển chế độ màu"
      >
        <Icon className="w-4 h-4 flex-shrink-0" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={cycle}
      className={`w-9 h-9 rounded-xl text-muted-foreground hover:text-foreground transition-colors ${className}`}
      title={`Chế độ: ${label}`}
    >
      <Icon className="w-4 h-4" />
    </Button>
  );
}
