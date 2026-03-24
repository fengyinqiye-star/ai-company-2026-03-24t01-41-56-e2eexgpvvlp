import { ContactFormData, ValidationError } from "@/types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: ContactFormData): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.name || data.name.trim().length === 0) {
    errors.push({ field: "name", message: "お名前を入力してください" });
  } else if (data.name.length > 100) {
    errors.push({
      field: "name",
      message: "お名前は100文字以内で入力してください",
    });
  }

  if (!data.email || data.email.trim().length === 0) {
    errors.push({
      field: "email",
      message: "メールアドレスを入力してください",
    });
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.push({
      field: "email",
      message: "有効なメールアドレスを入力してください",
    });
  }

  if (!data.message || data.message.trim().length === 0) {
    errors.push({
      field: "message",
      message: "お問い合わせ内容を入力してください",
    });
  } else if (data.message.length > 2000) {
    errors.push({
      field: "message",
      message: "お問い合わせ内容は2000文字以内で入力してください",
    });
  }

  return errors;
}
