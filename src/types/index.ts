/** お問い合わせフォームのデータ */
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

/** フォームのバリデーションエラー */
export interface ValidationError {
  field: keyof ContactFormData;
  message: string;
}

/** API レスポンス */
export interface ApiResponse {
  success: boolean;
  message?: string;
  errors?: ValidationError[];
}
