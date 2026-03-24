"use client";

import { useState } from "react";
import { validateContactForm } from "@/lib/validators";
import type { ContactFormData, ValidationError, ApiResponse } from "@/types";

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const getFieldError = (field: keyof ContactFormData): string | undefined => {
    return errors.find((e) => e.field === field)?.message;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for the changed field
    setErrors((prev) => prev.filter((err) => err.field !== name));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateContactForm(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors([]);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data: ApiResponse = await res.json();

      if (data.success) {
        setIsSubmitted(true);
      } else if (data.errors) {
        setErrors(data.errors);
      } else {
        setErrors([
          {
            field: "name",
            message:
              data.message ||
              "送信に失敗しました。時間をおいて再度お試しください",
          },
        ]);
      }
    } catch {
      setErrors([
        {
          field: "name",
          message: "送信に失敗しました。時間をおいて再度お試しください",
        },
      ]);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="bg-white px-4 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="rounded-xl bg-green-50 p-8 md:p-12">
            <svg
              className="mx-auto mb-4 h-12 w-12 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              送信完了
            </h2>
            <p className="text-gray-600">
              お問い合わせありがとうございます。
              <br />
              内容を確認の上、担当者よりご連絡いたします。
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 md:text-3xl">
          お問い合わせ
        </h2>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-xl bg-gray-50 p-6 md:p-10"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              お名前 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full rounded-lg border px-4 py-2.5 text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                getFieldError("name")
                  ? "border-red-300 bg-red-50"
                  : "border-gray-300 bg-white"
              }`}
              placeholder="山田太郎"
            />
            {getFieldError("name") && (
              <p className="mt-1 text-sm text-red-600">
                {getFieldError("name")}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              メールアドレス <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full rounded-lg border px-4 py-2.5 text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                getFieldError("email")
                  ? "border-red-300 bg-red-50"
                  : "border-gray-300 bg-white"
              }`}
              placeholder="example@email.com"
            />
            {getFieldError("email") && (
              <p className="mt-1 text-sm text-red-600">
                {getFieldError("email")}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              お問い合わせ内容 <span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className={`w-full rounded-lg border px-4 py-2.5 text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical ${
                getFieldError("message")
                  ? "border-red-300 bg-red-50"
                  : "border-gray-300 bg-white"
              }`}
              placeholder="お問い合わせ内容をご記入ください"
            />
            {getFieldError("message") && (
              <p className="mt-1 text-sm text-red-600">
                {getFieldError("message")}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-base"
          >
            {isSubmitting ? "送信中..." : "送信する"}
          </button>
        </form>
      </div>
    </section>
  );
}
