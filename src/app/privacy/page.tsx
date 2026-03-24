import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "プライバシーポリシー | テスト株式会社",
  description: "テスト株式会社のプライバシーポリシーです。",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <Link
            href="/"
            className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors"
          >
            テスト株式会社
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          プライバシーポリシー
        </h1>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              1. 収集する個人情報
            </h2>
            <p>
              当社は、お問い合わせフォームを通じて以下の個人情報を収集いたします。
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>お名前</li>
              <li>メールアドレス</li>
              <li>お問い合わせ内容</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              2. 利用目的
            </h2>
            <p>収集した個人情報は、以下の目的で利用いたします。</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>お問い合わせへの回答およびご連絡</li>
              <li>当社サービスに関する情報提供</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              3. 第三者提供
            </h2>
            <p>
              当社は、法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供することはありません。
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              4. 個人情報の管理
            </h2>
            <p>
              当社は、個人情報の正確性および安全性を確保するため、適切な管理体制を整備し、個人情報の漏えい、改ざん、紛失等の防止に努めます。
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              5. お問い合わせ先
            </h2>
            <p>
              個人情報の取り扱いに関するお問い合わせは、以下までご連絡ください。
            </p>
            <div className="mt-2">
              <p>テスト株式会社</p>
              <p>
                メール:{" "}
                <a
                  href="mailto:info@test-corp.example.com"
                  className="text-blue-600 hover:underline"
                >
                  info@test-corp.example.com
                </a>
              </p>
              <p>電話: 03-1234-5678</p>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              6. ポリシーの変更
            </h2>
            <p>
              当社は、必要に応じて本ポリシーを変更することがあります。変更後のプライバシーポリシーは、本ページにて公表した時点から効力を生じるものとします。
            </p>
          </section>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-6">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 hover:underline transition-colors"
          >
            <svg
              className="mr-1 h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            トップページに戻る
          </Link>
        </div>
      </main>

      <footer className="border-t border-gray-200 py-6">
        <p className="text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} テスト株式会社 All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
