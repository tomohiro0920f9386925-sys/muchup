'use client';

import { useState, useEffect } from 'react';
import { AccessCode } from '@/types';
import { accessCodeService } from '@/services/access-code.service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Copy, Plus, Search, ShieldCheck, Key, Loader2 } from 'lucide-react';

export function AdminView() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [codes, setCodes] = useState<AccessCode[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  const loadCodes = async () => {
    setLoading(true);
    try {
      const data = await accessCodeService.getCodes();
      setCodes(data);
    } catch (error) {
      toast.error('コードの取得に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadCodes();
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    if (password === 'friends2025') {
      setIsAuthenticated(true);
      toast.success('管理者ログインに成功しました');
    } else {
      toast.error('パスワードが違います');
    }
  };

  const generateCodes = async (count: number) => {
    setLoading(true);
    try {
      await accessCodeService.generateCodes(count);
      await loadCodes();
      toast.success(`${count}個のコードを生成しました`);
    } catch (error) {
      toast.error('生成に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success('コピーしました');
  };

  const filteredCodes = codes.filter(c => 
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <div className="flex justify-center mb-2">
              <ShieldCheck className="w-10 h-10 text-primary" />
            </div>
            <CardTitle className="text-xl text-center">管理画面</CardTitle>
            <CardDescription className="text-center">パスワードを入力してください</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            />
            <Button className="w-full" onClick={handleLogin}>
              認証
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold tracking-tight">コード管理</h2>
        <Button size="sm" variant="outline" onClick={() => setIsAuthenticated(false)}>
          閉じる
        </Button>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="flex-1" onClick={() => generateCodes(1)} disabled={loading}>
          +1個
        </Button>
        <Button variant="outline" size="sm" className="flex-1" onClick={() => generateCodes(10)} disabled={loading}>
          +10個
        </Button>
        <Button variant="outline" size="sm" className="flex-1" onClick={() => generateCodes(100)} disabled={loading}>
          +100個
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="コードを検索..." 
          className="pl-9"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading && codes.length === 0 ? (
        <div className="flex justify-center py-10">
          <Loader2 className="w-6 h-6 animate-spin text-primary opacity-50" />
        </div>
      ) : (
        <div className="space-y-3">
          {filteredCodes.map(code => (
            <Card key={code.id} className="border-none shadow-sm bg-muted/20">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={code.isUsed ? "text-muted-foreground" : "text-primary"}>
                    <Key className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono font-bold text-sm tracking-wider">{code.code}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(code.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={code.isUsed ? "secondary" : "default"}>
                    {code.isUsed ? "使用済" : "未使用"}
                  </Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => copyToClipboard(code.code)}>
                    <Copy className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
