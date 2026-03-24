import { validateContactForm } from "@/lib/validators";
import type { ContactFormData } from "@/types";

describe("validateContactForm", () => {
  // -- 正常系 --
  it("有効なデータの場合、エラーを返さない", () => {
    const data: ContactFormData = {
      name: "山田太郎",
      email: "yamada@example.com",
      message: "お問い合わせ内容です",
    };
    expect(validateContactForm(data)).toEqual([]);
  });

  it("境界値: name=1文字, message=1文字で通る", () => {
    const data: ContactFormData = {
      name: "A",
      email: "a@b.com",
      message: "X",
    };
    expect(validateContactForm(data)).toEqual([]);
  });

  it("境界値: name=100文字で通る", () => {
    const data: ContactFormData = {
      name: "A".repeat(100),
      email: "test@example.com",
      message: "テスト",
    };
    expect(validateContactForm(data)).toEqual([]);
  });

  it("境界値: message=2000文字で通る", () => {
    const data: ContactFormData = {
      name: "テスト",
      email: "test@example.com",
      message: "あ".repeat(2000),
    };
    expect(validateContactForm(data)).toEqual([]);
  });

  // -- 異常系: name --
  it("name が空文字の場合、エラーを返す", () => {
    const data: ContactFormData = {
      name: "",
      email: "test@example.com",
      message: "テスト",
    };
    const errors = validateContactForm(data);
    expect(errors).toHaveLength(1);
    expect(errors[0].field).toBe("name");
    expect(errors[0].message).toBe("お名前を入力してください");
  });

  it("name がスペースのみの場合、エラーを返す", () => {
    const data: ContactFormData = {
      name: "   ",
      email: "test@example.com",
      message: "テスト",
    };
    const errors = validateContactForm(data);
    expect(errors).toHaveLength(1);
    expect(errors[0].field).toBe("name");
  });

  it("name が101文字の場合、エラーを返す", () => {
    const data: ContactFormData = {
      name: "A".repeat(101),
      email: "test@example.com",
      message: "テスト",
    };
    const errors = validateContactForm(data);
    expect(errors).toHaveLength(1);
    expect(errors[0].field).toBe("name");
    expect(errors[0].message).toBe("お名前は100文字以内で入力してください");
  });

  // -- 異常系: email --
  it("email が空文字の場合、エラーを返す", () => {
    const data: ContactFormData = {
      name: "テスト",
      email: "",
      message: "テスト",
    };
    const errors = validateContactForm(data);
    expect(errors).toHaveLength(1);
    expect(errors[0].field).toBe("email");
    expect(errors[0].message).toBe("メールアドレスを入力してください");
  });

  it("email が不正な形式の場合、エラーを返す", () => {
    const invalidEmails = ["invalid", "no-at-sign.com", "@no-local.com", "spaces in@email.com"];
    for (const email of invalidEmails) {
      const data: ContactFormData = {
        name: "テスト",
        email,
        message: "テスト",
      };
      const errors = validateContactForm(data);
      expect(errors.some((e) => e.field === "email")).toBe(true);
    }
  });

  // -- 異常系: message --
  it("message が空文字の場合、エラーを返す", () => {
    const data: ContactFormData = {
      name: "テスト",
      email: "test@example.com",
      message: "",
    };
    const errors = validateContactForm(data);
    expect(errors).toHaveLength(1);
    expect(errors[0].field).toBe("message");
    expect(errors[0].message).toBe("お問い合わせ内容を入力してください");
  });

  it("message が2001文字の場合、エラーを返す", () => {
    const data: ContactFormData = {
      name: "テスト",
      email: "test@example.com",
      message: "あ".repeat(2001),
    };
    const errors = validateContactForm(data);
    expect(errors).toHaveLength(1);
    expect(errors[0].field).toBe("message");
    expect(errors[0].message).toBe("お問い合わせ内容は2000文字以内で入力してください");
  });

  // -- 複数エラー --
  it("全フィールドが空の場合、3つのエラーを返す", () => {
    const data: ContactFormData = {
      name: "",
      email: "",
      message: "",
    };
    const errors = validateContactForm(data);
    expect(errors).toHaveLength(3);
    expect(errors.map((e) => e.field)).toEqual(["name", "email", "message"]);
  });
});
