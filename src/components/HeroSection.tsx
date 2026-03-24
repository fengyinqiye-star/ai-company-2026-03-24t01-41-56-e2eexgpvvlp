export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-600 to-blue-800 px-4 py-24 text-center text-white md:py-32 lg:py-40">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
          テクノロジーで、
          <br className="sm:hidden" />
          未来をつくる。
        </h1>
        <p className="mb-8 text-lg text-blue-100 md:text-xl">
          テスト株式会社は、最先端のIT技術で
          <br className="hidden sm:block" />
          お客様のビジネス成長を支援します。
        </p>
        <a
          href="#contact"
          className="inline-block rounded-lg bg-white px-8 py-3 text-sm font-semibold text-blue-600 shadow-lg transition-all hover:bg-blue-50 hover:shadow-xl md:text-base"
        >
          お問い合わせはこちら
        </a>
      </div>
    </section>
  );
}
