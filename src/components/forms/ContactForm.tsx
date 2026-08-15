"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Deal } from "@/data/deals";
import {
  INQUIRY_TYPES,
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/contactSchema";
import { Button } from "@/components/ui/Button";

const defaultValues: ContactFormValues = {
  companyName: "",
  name: "",
  department: "",
  email: "",
  phone: "",
  inquiryType: INQUIRY_TYPES[0],
  interestedDeal: "",
  desiredCountry: "",
  desiredIndustry: "",
  investmentBudget: "",
  desiredStake: "",
  purpose: "",
  message: "",
  ndaRequested: false,
  privacyConsent: false,
  companyWebsite: "",
};

export function ContactForm({
  deals,
  initialDealSlug,
}: {
  deals: Deal[];
  initialDealSlug?: string;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      ...defaultValues,
      interestedDeal:
        deals.find((deal) => deal.slug === initialDealSlug)?.title ?? "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("送信に失敗しました");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border border-border bg-surface p-10 text-center"
      >
        <h2 className="text-xl font-bold text-ink">
          お問い合わせを受け付けました
        </h2>
        <p className="mt-3 text-sm leading-[1.9] text-ink-secondary">
          お問い合わせいただきありがとうございます。内容を確認のうえ、担当者よりご連絡いたします。
        </p>
      </div>
    );
  }

  const errorClass = "mt-1.5 text-xs text-red-400";
  const fieldClass =
    "mt-1.5 w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-border-strong focus:outline-none";
  const labelClass = "block text-sm font-medium text-ink";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-8 rounded-lg border border-border bg-surface p-6 sm:p-10"
    >
      {status === "error" ? (
        <p
          role="alert"
          className="rounded-md border border-red-900/50 bg-red-950/40 px-4 py-3 text-sm text-red-300"
        >
          送信中にエラーが発生しました。時間をおいて再度お試しください。
        </p>
      ) : null}

      {/* ハニーポット: 人間の利用者には見えない項目 */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="companyWebsite">Webサイト</label>
        <input
          id="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="companyName">
            会社名 <span className="text-red-400">*</span>
          </label>
          <input
            id="companyName"
            className={fieldClass}
            aria-invalid={!!errors.companyName}
            aria-describedby={errors.companyName ? "companyName-error" : undefined}
            {...register("companyName")}
          />
          {errors.companyName ? (
            <p id="companyName-error" className={errorClass}>
              {errors.companyName.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="name">
            氏名 <span className="text-red-400">*</span>
          </label>
          <input
            id="name"
            className={fieldClass}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p id="name-error" className={errorClass}>
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="department">
            部署・役職
          </label>
          <input id="department" className={fieldClass} {...register("department")} />
        </div>

        <div>
          <label className={labelClass} htmlFor="email">
            メールアドレス <span className="text-red-400">*</span>
          </label>
          <input
            id="email"
            type="email"
            className={fieldClass}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className={errorClass}>
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            電話番号
          </label>
          <input
            id="phone"
            type="tel"
            className={fieldClass}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="phone-error" className={errorClass}>
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="inquiryType">
            お問い合わせ種別 <span className="text-red-400">*</span>
          </label>
          <select id="inquiryType" className={fieldClass} {...register("inquiryType")}>
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="interestedDeal">
            関心のある案件
          </label>
          <select
            id="interestedDeal"
            className={fieldClass}
            {...register("interestedDeal")}
          >
            <option value="">特になし</option>
            {deals.map((deal) => (
              <option key={deal.id} value={deal.title}>
                {deal.code}｜{deal.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="desiredCountry">
            希望する国・地域
          </label>
          <input id="desiredCountry" className={fieldClass} {...register("desiredCountry")} />
        </div>

        <div>
          <label className={labelClass} htmlFor="desiredIndustry">
            希望業種
          </label>
          <input id="desiredIndustry" className={fieldClass} {...register("desiredIndustry")} />
        </div>

        <div>
          <label className={labelClass} htmlFor="investmentBudget">
            想定投資金額
          </label>
          <input id="investmentBudget" className={fieldClass} {...register("investmentBudget")} />
        </div>

        <div>
          <label className={labelClass} htmlFor="desiredStake">
            希望取得持分
          </label>
          <input id="desiredStake" className={fieldClass} {...register("desiredStake")} />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="purpose">
            買収目的
          </label>
          <input id="purpose" className={fieldClass} {...register("purpose")} />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="message">
            お問い合わせ内容 <span className="text-red-400">*</span>
          </label>
          <textarea
            id="message"
            rows={6}
            className={fieldClass}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message ? (
            <p id="message-error" className={errorClass}>
              {errors.message.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-4 border-t border-border pt-6">
        <label className="flex items-start gap-3 text-sm text-ink-secondary">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-border"
            {...register("ndaRequested")}
          />
          秘密保持契約(NDA)の締結を希望する
        </label>

        <div>
          <label className="flex items-start gap-3 text-sm text-ink-secondary">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-border"
              aria-invalid={!!errors.privacyConsent}
              aria-describedby={
                errors.privacyConsent ? "privacyConsent-error" : undefined
              }
              {...register("privacyConsent")}
            />
            <span>
              <a href="/privacy" className="underline hover:text-ink">
                個人情報取扱方針
              </a>
              に同意する <span className="text-red-400">*</span>
            </span>
          </label>
          {errors.privacyConsent ? (
            <p id="privacyConsent-error" className={errorClass}>
              {errors.privacyConsent.message}
            </p>
          ) : null}
        </div>
      </div>

      <Button type="submit" disabled={status === "submitting"} className="w-full">
        {status === "submitting" ? "送信中..." : "入力内容を確認する"}
      </Button>
    </form>
  );
}
