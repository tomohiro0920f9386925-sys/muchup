'use client';

import { useState } from 'react';
import { useAccess } from '@/hooks/use-access';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Lock, Loader2 } from 'lucide-react';

export function AccessGate({ children }: { children: React.ReactNode }) {
  const { isPassed, validate } = useAccess();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  if (isPassed === null) return null; // Loading state from hook

  if (!isPassed) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Lock className="w-8 h-8 text-primary" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">アクセスコード入力</CardTitle>
            <CardDescription>
              このアプリは友達限定です。<br />
              招待コードを入力して進んでください。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input
                placeholder="AAAA-1111"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="text-center text-lg tracking-widest font-mono"
                disabled={loading}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              className="w-full" 
              disabled={loading}
              onClick={async () => {
                setLoading(true);
                try {
                  const success = await validate(code);
                  if (success) {
                    toast.success('アクセスが許可されました');
                  } else {
                    toast.error('無効なコードです');
                  }
                } finally {
                  setLoading(false);
                }
              }}
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              入室する
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
