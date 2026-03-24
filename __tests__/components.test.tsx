/**
 * コンポーネントの単体テスト
 */
import React from "react";
import "@testing-library/jest-dom/jest-globals";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// -- HeroSection --
import HeroSection from "@/components/HeroSection";

describe("HeroSection", () => {
  it("キャッチコピーを表示する", () => {
    render(<HeroSection />);
    expect(screen.getByText(/テクノロジーで/)).toBeInTheDocument();
    expect(screen.getByText(/未来をつくる/)).toBeInTheDocument();
  });

  it("CTAボタンがお問い合わせへのリンクを持つ", () => {
    render(<HeroSection />);
    const cta = screen.getByText("お問い合わせはこちら");
    expect(cta).toBeInTheDocument();
    expect(cta.getAttribute("href")).toBe("#contact");
  });
});

// -- AboutSection --
import AboutSection from "@/components/AboutSection";

describe("AboutSection", () => {
  it("会社概要の見出しを表示する", () => {
    render(<AboutSection />);
    expect(screen.getByText("会社概要")).toBeInTheDocument();
  });

  it("会社名を表示する", () => {
    render(<AboutSection />);
    expect(screen.getAllByText("テスト株式会社").length).toBeGreaterThan(0);
  });

  it("連絡先メールアドレスを表示する", () => {
    render(<AboutSection />);
    const emailLink = screen.getByText("info@test-corp.example.com");
    expect(emailLink).toBeInTheDocument();
    expect(emailLink.getAttribute("href")).toBe("mailto:info@test-corp.example.com");
  });

  it("電話番号を表示する", () => {
    render(<AboutSection />);
    const phoneLink = screen.getByText("03-1234-5678");
    expect(phoneLink).toBeInTheDocument();
    expect(phoneLink.getAttribute("href")).toBe("tel:03-1234-5678");
  });

  it("id=about のセクションがある", () => {
    const { container } = render(<AboutSection />);
    expect(container.querySelector("#about")).toBeTruthy();
  });
});

// -- Header --
import Header from "@/components/Header";

describe("Header", () => {
  it("会社名ロゴを表示する", () => {
    render(<Header />);
    expect(screen.getByText("テスト株式会社")).toBeInTheDocument();
  });

  it("デスクトップナビリンクを表示する", () => {
    render(<Header />);
    expect(screen.getByText("会社概要")).toBeInTheDocument();
    expect(screen.getByText("お問い合わせ")).toBeInTheDocument();
  });

  it("ハンバーガーメニューボタンが存在する", () => {
    render(<Header />);
    const btn = screen.getByLabelText("メニューを開閉");
    expect(btn).toBeInTheDocument();
    expect(btn.getAttribute("aria-expanded")).toBe("false");
  });

  it("ハンバーガーメニューの開閉が動作する", async () => {
    render(<Header />);
    const btn = screen.getByLabelText("メニューを開閉");

    // 初期状態: モバイルメニューなし
    expect(screen.queryByLabelText("モバイルナビゲーション")).toBeNull();

    // クリックで開く
    await act(async () => {
      fireEvent.click(btn);
    });
    expect(btn.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByLabelText("モバイルナビゲーション")).toBeInTheDocument();

    // 再クリックで閉じる
    await act(async () => {
      fireEvent.click(btn);
    });
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByLabelText("モバイルナビゲーション")).toBeNull();
  });

  it("モバイルメニュー内のリンクをクリックするとメニューが閉じる", async () => {
    render(<Header />);
    const btn = screen.getByLabelText("メニューを開閉");

    await act(async () => {
      fireEvent.click(btn);
    });

    const mobileNav = screen.getByLabelText("モバイルナビゲーション");
    const aboutLink = mobileNav.querySelector('a[href="#about"]');
    expect(aboutLink).toBeTruthy();

    await act(async () => {
      fireEvent.click(aboutLink!);
    });
    expect(screen.queryByLabelText("モバイルナビゲーション")).toBeNull();
  });
});

// -- Footer --
import Footer from "@/components/Footer";

// next/link のモック
jest.mock("next/link", () => {
  const MockLink = (props: { children: React.ReactNode; href: string; [key: string]: unknown }) => {
    const { children, href, ...rest } = props;
    return React.createElement("a", { href, ...rest }, children);
  };
  return MockLink;
});

describe("Footer", () => {
  it("コピーライトを表示する", () => {
    render(<Footer />);
    expect(screen.getByText(/テスト株式会社 All Rights Reserved/)).toBeInTheDocument();
  });

  it("プライバシーポリシーへのリンクがある", () => {
    render(<Footer />);
    const link = screen.getByText("プライバシーポリシー");
    expect(link).toBeInTheDocument();
    expect(link.getAttribute("href")).toBe("/privacy");
  });
});

// -- ContactSection --
import ContactSection from "@/components/ContactSection";

describe("ContactSection", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("フォームを表示する", () => {
    render(<ContactSection />);
    expect(screen.getByText("お問い合わせ")).toBeInTheDocument();
    expect(screen.getByLabelText(/お名前/)).toBeInTheDocument();
    expect(screen.getByLabelText(/メールアドレス/)).toBeInTheDocument();
    expect(screen.getByLabelText(/お問い合わせ内容/)).toBeInTheDocument();
    expect(screen.getByText("送信する")).toBeInTheDocument();
  });

  it("id=contact のセクションがある", () => {
    const { container } = render(<ContactSection />);
    expect(container.querySelector("#contact")).toBeTruthy();
  });

  it("空のまま送信するとバリデーションエラーが表示される", async () => {
    render(<ContactSection />);
    const submitBtn = screen.getByText("送信する");

    await act(async () => {
      fireEvent.click(submitBtn);
    });

    expect(screen.getByText("お名前を入力してください")).toBeInTheDocument();
    expect(screen.getByText("メールアドレスを入力してください")).toBeInTheDocument();
    expect(screen.getByText("お問い合わせ内容を入力してください")).toBeInTheDocument();
  });

  it("不正なメールアドレスでバリデーションエラーが表示される", async () => {
    const user = userEvent.setup();
    render(<ContactSection />);

    await user.type(screen.getByLabelText(/お名前/), "テスト太郎");
    await user.type(screen.getByLabelText(/メールアドレス/), "invalid");
    await user.type(screen.getByLabelText(/お問い合わせ内容/), "テスト");

    await act(async () => {
      fireEvent.click(screen.getByText("送信する"));
    });

    expect(screen.getByText("有効なメールアドレスを入力してください")).toBeInTheDocument();
  });

  it("入力するとそのフィールドのエラーがクリアされる", async () => {
    const user = userEvent.setup();
    render(<ContactSection />);

    // まずエラーを出す
    await act(async () => {
      fireEvent.click(screen.getByText("送信する"));
    });
    expect(screen.getByText("お名前を入力してください")).toBeInTheDocument();

    // name に入力するとname のエラーが消える
    await user.type(screen.getByLabelText(/お名前/), "テスト");
    expect(screen.queryByText("お名前を入力してください")).toBeNull();
    // 他のエラーは残る
    expect(screen.getByText("メールアドレスを入力してください")).toBeInTheDocument();
  });

  it("送信成功時に完了メッセージを表示する", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      json: () =>
        Promise.resolve({
          success: true,
          message: "お問い合わせを受け付けました",
        }),
    });

    const user = userEvent.setup();
    render(<ContactSection />);

    await user.type(screen.getByLabelText(/お名前/), "テスト太郎");
    await user.type(screen.getByLabelText(/メールアドレス/), "test@example.com");
    await user.type(screen.getByLabelText(/お問い合わせ内容/), "テスト内容です");

    await act(async () => {
      fireEvent.click(screen.getByText("送信する"));
    });

    await waitFor(() => {
      expect(screen.getByText("送信完了")).toBeInTheDocument();
      expect(screen.getByText(/お問い合わせありがとうございます/)).toBeInTheDocument();
    });
  });

  it("API がバリデーションエラーを返した場合エラーを表示する", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      json: () =>
        Promise.resolve({
          success: false,
          errors: [{ field: "email", message: "サーバー側のメールエラー" }],
        }),
    });

    const user = userEvent.setup();
    render(<ContactSection />);

    await user.type(screen.getByLabelText(/お名前/), "テスト太郎");
    await user.type(screen.getByLabelText(/メールアドレス/), "test@example.com");
    await user.type(screen.getByLabelText(/お問い合わせ内容/), "テスト内容です");

    await act(async () => {
      fireEvent.click(screen.getByText("送信する"));
    });

    await waitFor(() => {
      expect(screen.getByText("サーバー側のメールエラー")).toBeInTheDocument();
    });
  });

  it("API がサーバーエラーを返した場合エラーを表示する", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      json: () =>
        Promise.resolve({
          success: false,
          message: "送信に失敗しました。時間をおいて再度お試しください",
        }),
    });

    const user = userEvent.setup();
    render(<ContactSection />);

    await user.type(screen.getByLabelText(/お名前/), "テスト太郎");
    await user.type(screen.getByLabelText(/メールアドレス/), "test@example.com");
    await user.type(screen.getByLabelText(/お問い合わせ内容/), "テスト内容です");

    await act(async () => {
      fireEvent.click(screen.getByText("送信する"));
    });

    await waitFor(() => {
      expect(
        screen.getByText("送信に失敗しました。時間をおいて再度お試しください")
      ).toBeInTheDocument();
    });
  });

  it("fetch が例外を投げた場合エラーを表示する", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("Network error"));

    const user = userEvent.setup();
    render(<ContactSection />);

    await user.type(screen.getByLabelText(/お名前/), "テスト太郎");
    await user.type(screen.getByLabelText(/メールアドレス/), "test@example.com");
    await user.type(screen.getByLabelText(/お問い合わせ内容/), "テスト内容です");

    await act(async () => {
      fireEvent.click(screen.getByText("送信する"));
    });

    await waitFor(() => {
      expect(
        screen.getByText("送信に失敗しました。時間をおいて再度お試しください")
      ).toBeInTheDocument();
    });
  });

  it("送信中はボタンが無効化される", async () => {
    let resolvePromise: (value: unknown) => void;
    global.fetch = jest.fn().mockImplementation(
      () =>
        new Promise((resolve) => {
          resolvePromise = resolve;
        })
    );

    const user = userEvent.setup();
    render(<ContactSection />);

    await user.type(screen.getByLabelText(/お名前/), "テスト太郎");
    await user.type(screen.getByLabelText(/メールアドレス/), "test@example.com");
    await user.type(screen.getByLabelText(/お問い合わせ内容/), "テスト内容です");

    await act(async () => {
      fireEvent.click(screen.getByText("送信する"));
    });

    expect(screen.getByText("送信中...")).toBeInTheDocument();
    expect(screen.getByText("送信中...")).toBeDisabled();

    // Resolve to clean up
    await act(async () => {
      resolvePromise!({
        json: () => Promise.resolve({ success: true, message: "OK" }),
      });
    });
  });
});
