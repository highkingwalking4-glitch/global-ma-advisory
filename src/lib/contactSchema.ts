import { z } from "zod";

export const INQUIRY_TYPES = [
  "掲載案件について詳しく知りたい",
  "海外M&A案件を探している",
  "買収戦略について相談したい",
  "海外案件の売却を相談したい",
  "業務提携・専門家連携を相談したい",
  "その他",
] as const;

export const contactFormSchema = z.object({
  companyName: z.string().trim().min(1, "会社名を入力してください").max(200),
  name: z.string().trim().min(1, "氏名を入力してください").max(100),
  department: z.string().trim().max(100).optional().or(z.literal("")),
  email: z
    .string()
    .trim()
    .min(1, "メールアドレスを入力してください")
    .email("メールアドレスの形式が正しくありません"),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9()+\-\s]*$/, "電話番号は数字・ハイフンのみ入力してください")
    .optional()
    .or(z.literal("")),
  inquiryType: z.enum(INQUIRY_TYPES, {
    error: "お問い合わせ種別を選択してください",
  }),
  interestedDeal: z.string().trim().max(200).optional().or(z.literal("")),
  desiredCountry: z.string().trim().max(200).optional().or(z.literal("")),
  desiredIndustry: z.string().trim().max(200).optional().or(z.literal("")),
  investmentBudget: z.string().trim().max(200).optional().or(z.literal("")),
  desiredStake: z.string().trim().max(200).optional().or(z.literal("")),
  purpose: z.string().trim().max(500).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(1, "お問い合わせ内容を入力してください")
    .max(2000, "お問い合わせ内容は2000文字以内で入力してください"),
  ndaRequested: z.boolean().optional(),
  privacyConsent: z
    .boolean()
    .refine((value) => value === true, {
      error: "個人情報取扱方針への同意が必要です",
    }),
  // ハニーポット: botはこの非表示項目に値を入れてしまうため、値が入っていたら拒否する
  companyWebsite: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
