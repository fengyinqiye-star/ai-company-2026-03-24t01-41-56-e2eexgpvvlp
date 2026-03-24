export default function AboutSection() {
  return (
    <section id="about" className="bg-gray-50 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 md:text-3xl">
          会社概要
        </h2>

        <div className="rounded-xl bg-white p-6 shadow-sm md:p-10">
          <p className="mb-8 text-gray-700 leading-relaxed md:text-lg">
            テスト株式会社は、2020年の設立以来、Webアプリケーション開発・システムコンサルティングを通じて、
            多くの企業様のデジタルトランスフォーメーションを支援してまいりました。
            最新のテクノロジーと確かな技術力で、お客様のビジネス課題を解決いたします。
          </p>

          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="w-full text-sm md:text-base">
              <tbody>
                <tr className="border-b border-gray-200">
                  <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-1/3">
                    会社名
                  </th>
                  <td className="px-4 py-3 text-gray-900">テスト株式会社</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700">
                    設立
                  </th>
                  <td className="px-4 py-3 text-gray-900">2020年4月</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700">
                    代表者
                  </th>
                  <td className="px-4 py-3 text-gray-900">テスト太郎</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700">
                    所在地
                  </th>
                  <td className="px-4 py-3 text-gray-900">
                    東京都渋谷区テスト1-2-3 テストビル5F
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700">
                    事業内容
                  </th>
                  <td className="px-4 py-3 text-gray-900">
                    Webアプリケーション開発、システムコンサルティング、IT人材育成
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700">
                    メール
                  </th>
                  <td className="px-4 py-3">
                    <a
                      href="mailto:info@test-corp.example.com"
                      className="text-blue-600 hover:underline"
                    >
                      info@test-corp.example.com
                    </a>
                  </td>
                </tr>
                <tr>
                  <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700">
                    電話番号
                  </th>
                  <td className="px-4 py-3">
                    <a
                      href="tel:03-1234-5678"
                      className="text-blue-600 hover:underline"
                    >
                      03-1234-5678
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
