"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, LogIn, Mail, Lock } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MOCK_AUTH_USER } from "@/lib/auth";
import { useAuthStore } from "@/stores/useAuthStore";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setUser = useAuthStore((s) => s.setUser);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const redirect = searchParams.get("redirect") ?? "/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "로그인에 실패했습니다");
        return;
      }

      setUser(data.user);
      router.replace(redirect.startsWith("/dashboard") ? redirect : "/dashboard");
      router.refresh();
    } catch {
      setError("네트워크 오류가 발생했습니다");
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail(MOCK_AUTH_USER.email);
    setPassword(MOCK_AUTH_USER.password);
    setError(null);
  };

  return (
    <Card className="w-full max-w-md glow-accent surface-neon" padding="lg">
      <div className="mb-8 flex justify-center">
        <Logo size="md" />
      </div>

      <h1 className="text-center text-xl font-bold">로그인</h1>
      <p className="mt-1 text-center text-sm text-muted">
        파장 대시보드에 접속하려면 로그인하세요
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-muted">
            이메일
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="demo@pajang.kr"
              className="w-full rounded-xl border border-border bg-card-hover py-2.5 pl-10 pr-3 text-sm outline-none transition-colors focus:border-accent/50 focus:shadow-[0_0_16px_var(--accent-glow)]"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-muted">
            비밀번호
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-border bg-card-hover py-2.5 pl-10 pr-3 text-sm outline-none transition-colors focus:border-accent/50 focus:shadow-[0_0_16px_var(--accent-glow)]"
              required
            />
          </div>
        </div>

        {error && (
          <p className="rounded-xl border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {error}
          </p>
        )}

        <Button type="submit" variant="gradient" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <LogIn className="h-4 w-4" />
          )}
          로그인
        </Button>
      </form>

      <div className="mt-6 rounded-xl border border-border-subtle bg-card-hover p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
          데모 계정
        </p>
        <p className="mt-2 font-mono text-xs text-foreground">
          {MOCK_AUTH_USER.email}
        </p>
        <p className="font-mono text-xs text-muted">비밀번호: {MOCK_AUTH_USER.password}</p>
        <button
          type="button"
          onClick={fillDemo}
          className="mt-3 text-xs font-medium text-accent-secondary hover:underline"
        >
          데모 계정 자동 입력 →
        </button>
      </div>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="gradient-mesh flex min-h-screen items-center justify-center p-4">
      <Suspense
        fallback={
          <div className="flex items-center gap-2 text-muted">
            <Loader2 className="h-5 w-5 animate-spin" />
            로딩 중...
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
