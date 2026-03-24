// シンプルなインメモリレート制限（Vercel Serverless では関数インスタンスごと）
const rateLimit = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1分
const RATE_LIMIT_MAX = 5; // 1分あたり最大5リクエスト

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

/** テスト用: レート制限をリセット */
export function resetRateLimit(): void {
  rateLimit.clear();
}
