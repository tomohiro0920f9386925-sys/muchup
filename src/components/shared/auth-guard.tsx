'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { UserCircle, Loader2 } from 'lucide-react';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading, login } = useAuth();
  const [username, setUsername] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <Loader2 className="w-8 h-8 animate-spin text-primary opacity-50" />
    </div>
  );

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <UserCircle className="w-8 h-8 text-primary" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">アカウント作成 / ログイン</CardTitle>
            <CardDescription>
              ニックネームを入力して開始しましょう
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">ログイン</TabsTrigger>
                <TabsTrigger value="signup">新規登録</TabsTrigger>
              </TabsList>
              <TabsContent value="login" className="pt-4">
                <div className="space-y-4">
                  <Input
                    placeholder="ニックネーム"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={actionLoading}
                  />
                  <Button 
                    className="w-full" 
                    disabled={actionLoading}
                    onClick={async () => {
                      if (!username) return toast.error('ニックネームを入力してください');
                      setActionLoading(true);
                      try {
                        await login(username);
                        toast.success('ログインしました');
                      } catch (e: any) {
                        toast.error(e.message || 'ログインに失敗しました');
                        console.error('Login detailed error:', e);
                      } finally {
                        setActionLoading(false);
                      }
                    }}
                  >
                    {actionLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    ログイン
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="signup" className="pt-4">
                <div className="space-y-4">
                  <Input
                    placeholder="ニックネーム"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={actionLoading}
                  />
                  <Button 
                    className="w-full" 
                    disabled={actionLoading}
                    onClick={async () => {
                      if (!username) return toast.error('ニックネームを入力してください');
                      setActionLoading(true);
                      try {
                        await login(username);
                        toast.success('アカウントを作成しました');
                      } catch (e: any) {
                        toast.error(e.message || '登録に失敗しました');
                        console.error('Signup detailed error:', e);
                      } finally {
                        setActionLoading(false);
                      }
                    }}
                  >
                    {actionLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    登録する
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
