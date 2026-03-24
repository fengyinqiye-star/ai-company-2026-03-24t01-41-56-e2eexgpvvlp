/**
 * @jest-environment node
 */

/**
 * /api/contact API Route のテスト
 * Node.js 環境で NextRequest/NextResponse を使用
 */
import { POST } from "@/app/api/contact/route";
import { resetRateLimit } from "@/lib/rateLimit";
import { NextRequest } from "next/server";

function createRequest(body: unknown): NextRequest {
  return new NextRequest("http://localhost:3000/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    resetRateLimit();
  });

  // -- 正常系 --
  it("有効なデータで 200 を返す", async () => {
    const req = createRequest({
      name: "山田太郎",
      email: "yamada@example.com",
      message: "テストメッセージ",
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.message).toBe("お問い合わせを受け付けました");
  });

  // -- バリデーションエラー --
  it("name が空の場合 400 を返す", async () => {
    const req = createRequest({
      name: "",
      email: "test@example.com",
      message: "テスト",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.success).toBe(false);
    expect(json.errors).toBeDefined();
    expect(json.errors.some((e: { field: string }) => e.field === "name")).toBe(true);
  });

  it("email が不正な形式の場合 400 を返す", async () => {
    const req = createRequest({
      name: "テスト",
      email: "invalid-email",
      message: "テスト",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.success).toBe(false);
    expect(json.errors.some((e: { field: string }) => e.field === "email")).toBe(true);
  });

  it("message が空の場合 400 を返す", async () => {
    const req = createRequest({
      name: "テスト",
      email: "test@example.com",
      message: "",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.success).toBe(false);
    expect(json.errors.some((e: { field: string }) => e.field === "message")).toBe(true);
  });

  it("全フィールドが空の場合 3つのエラーを返す", async () => {
    const req = createRequest({
      name: "",
      email: "",
      message: "",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.errors).toHaveLength(3);
  });

  // -- サーバーエラー --
  it("不正なJSONの場合 500 を返す", async () => {
    const req = new NextRequest("http://localhost:3000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "this is not json",
    });
    const res = await POST(req);
    expect(res.status).toBe(500);
    const json = await res.json();
    expect(json.success).toBe(false);
    expect(json.message).toBeDefined();
  });
});
