import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-6xl text-center">
        <div className="mb-4">
          <Link
            href="/privacy"
            className="text-sm text-gray-600 hover:text-blue-600 hover:underline transition-colors"
          >
            プライバシーポリシー
          </Link>
        </div>
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} テスト株式会社 All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
