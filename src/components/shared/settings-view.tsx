'use client';

import { useState, useRef } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useAccess } from '@/hooks/use-access';
import { profileService } from '@/services/profile.service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useTheme } from 'next-themes';
import { LogOut, Moon, Sun, Camera, ShieldAlert, Loader2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export function SettingsView() {
  const { user, logout, checkAuth } = useAuth();
  const { reset: resetAccess } = useAccess();
  const { theme, setTheme } = useTheme();
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      return toast.error('ファイルサイズは2MB以下にしてください');
    }

    setUploading(true);
    try {
      await profileService.uploadAvatar(user.id, file);
      await checkAuth(); // Reload user data
      toast.success('プロフィール画像を更新しました');
    } catch (error) {
      console.error('Upload failed:', error);
      toast.error('画像のアップロードに失敗しました');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      <h2 className="text-2xl font-bold tracking-tight">設定</h2>

      {/* Profile Card */}
      <Card className="border-none shadow-sm bg-muted/30">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
              <Avatar className="w-24 h-24 border-4 border-background shadow-xl">
                <AvatarImage src={user.avatar} className="object-cover" />
                <AvatarFallback className="text-2xl">{user.username[0]}</AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                {uploading ? <Loader2 className="w-6 h-6 text-white animate-spin" /> : <Camera className="w-6 h-6 text-white" />}
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold">{user.username}</h3>
              <p className="text-sm text-muted-foreground">{user.age}歳 • {user.gender === 'male' ? '男性' : '女性'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appearance Settings */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            外観設定
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <Label htmlFor="dark-mode">ダークモード</Label>
            <Switch
              id="dark-mode"
              checked={theme === 'dark'}
              onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
            />
          </div>
        </CardContent>
      </Card>

      {/* System Settings */}
      <div className="space-y-4 pt-4">
        <Button 
          variant="outline" 
          className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 border-red-200"
          onClick={() => {
            resetAccess();
            toast.info('アクセス権限をリセットしました');
            window.location.reload();
          }}
        >
          <ShieldAlert className="w-4 h-4 mr-2" />
          アクセスコードをリセット
        </Button>

        <Button 
          variant="ghost" 
          className="w-full justify-start text-muted-foreground"
          onClick={() => {
            logout();
            toast.info('ログアウトしました');
          }}
        >
          <LogOut className="w-4 h-4 mr-2" />
          ログアウト
        </Button>
      </div>

      <div className="text-center pt-8 opacity-30">
        <p className="text-[10px] font-mono uppercase tracking-widest">MuchApp v1.0.0</p>
      </div>
    </div>
  );
}
