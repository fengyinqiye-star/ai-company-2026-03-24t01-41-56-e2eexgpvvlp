/**
 * ページコンポーネントのテスト
 */
import React from "react";
import "@testing-library/jest-dom/jest-globals";
import { render, screen } from "@testing-library/react";

// next/link と next/font のモック
jest.mock("next/link", () => {
  const MockLink = (props: { children: React.ReactNode; href: string; [key: string]: unknown }) => {
    const { children, href, ...rest } = props;
    return React.createElement("a", { href, ...rest }, children);
  };
  return MockLink;
});

jest.mock("next/font/google", () => ({
  Noto_Sans_JP: () => ({
    className: "mock-noto-sans-jp",
  }),
}));

// -- トップページ --
import Home from "@/app/page";

describe("トップページ (/)", () => {
  it("全セクションが表示される", () => {
    render(<Home />);
    // ヘッダー
    expect(screen.getAllByText("テスト株式会社").length).toBeGreaterThan(0);
    // ヒーローセクション
    expect(screen.getByText(/テクノロジーで/)).toBeInTheDocument();
    // 会社概要（ナビ + セクション見出し）
    expect(screen.getAllByText("会社概要").length).toBeGreaterThanOrEqual(1);
    // お問い合わせ（ナビ + セクション見出し）
    expect(screen.getAllByText("お問い合わせ").length).toBeGreaterThanOrEqual(1);
    // フッター
    expect(screen.getByText(/All Rights Reserved/)).toBeInTheDocument();
  });

  it("main 要素が存在する", () => {
    const { container } = render(<Home />);
    expect(container.querySelector("main")).toBeTruthy();
  });

  it("header 要素が存在する", () => {
    const { container } = render(<Home />);
    expect(container.querySelector("header")).toBeTruthy();
  });

  it("footer 要素が存在する", () => {
    const { container } = render(<Home />);
    expect(container.querySelector("footer")).toBeTruthy();
  });
});

// -- プライバシーポリシーページ --
import PrivacyPage from "@/app/privacy/page";

describe("プライバシーポリシーページ (/privacy)", () => {
  it("見出しを表示する", () => {
    render(<PrivacyPage />);
    expect(screen.getByText("プライバシーポリシー")).toBeInTheDocument();
  });

  it("収集する個人情報のセクションがある", () => {
    render(<PrivacyPage />);
    expect(screen.getByText("1. 収集する個人情報")).toBeInTheDocument();
    expect(screen.getByText("お名前")).toBeInTheDocument();
    expect(screen.getByText("メールアドレス")).toBeInTheDocument();
    expect(screen.getByText("お問い合わせ内容")).toBeInTheDocument();
  });

  it("利用目的のセクションがある", () => {
    render(<PrivacyPage />);
    expect(screen.getByText("2. 利用目的")).toBeInTheDocument();
  });

  it("問い合わせ先が表示される", () => {
    render(<PrivacyPage />);
    expect(screen.getByText("5. お問い合わせ先")).toBeInTheDocument();
    expect(screen.getByText("info@test-corp.example.com")).toBeInTheDocument();
    expect(screen.getByText(/03-1234-5678/)).toBeInTheDocument();
  });

  it("トップページへの戻りリンクがある", () => {
    render(<PrivacyPage />);
    const backLink = screen.getByText("トップページに戻る");
    expect(backLink).toBeInTheDocument();
    expect(backLink.getAttribute("href")).toBe("/");
  });

  it("ヘッダーに会社名リンクがある", () => {
    render(<PrivacyPage />);
    const headerLinks = screen.getAllByText("テスト株式会社");
    const headerLink = headerLinks.find(
      (el) => el.tagName === "A" && el.getAttribute("href") === "/"
    );
    expect(headerLink).toBeTruthy();
  });

  it("フッターにコピーライトがある", () => {
    render(<PrivacyPage />);
    expect(screen.getByText(/テスト株式会社 All Rights Reserved/)).toBeInTheDocument();
  });
});
