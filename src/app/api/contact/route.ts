import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/contactSchema";
import { siteConfig } from "@/data/siteConfig";

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = contactFormSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "入力内容に誤りがあります" },
      { status: 400 }
    );
  }

  const values = parsed.data;

  // ハニーポットに値が入っている場合はbotとみなし、送信済みのように振る舞って終了する
  if (values.companyWebsite) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !toEmail) {
    // 開発環境などキー未設定時は送信をスキップする(個人情報はログに出力しない)
    console.info("[contact] RESEND_API_KEY/CONTACT_TO_EMAIL未設定のため送信をスキップしました");
    return NextResponse.json({ ok: true });
  }

  const resend = new Resend(apiKey);
  const subject = `【お問い合わせ】${values.inquiryType}｜${values.companyName}様`;
  const bodyLines = [
    `会社名: ${values.companyName}`,
    `氏名: ${values.name}`,
    values.department ? `部署・役職: ${values.department}` : null,
    `メールアドレス: ${values.email}`,
    values.phone ? `電話番号: ${values.phone}` : null,
    `お問い合わせ種別: ${values.inquiryType}`,
    values.interestedDeal ? `関心のある案件: ${values.interestedDeal}` : null,
    values.desiredCountry ? `希望する国・地域: ${values.desiredCountry}` : null,
    values.desiredIndustry ? `希望業種: ${values.desiredIndustry}` : null,
    values.investmentBudget ? `想定投資金額: ${values.investmentBudget}` : null,
    values.desiredStake ? `希望取得持分: ${values.desiredStake}` : null,
    values.purpose ? `買収目的: ${values.purpose}` : null,
    `NDA締結希望: ${values.ndaRequested ? "希望する" : "希望しない"}`,
    "",
    "お問い合わせ内容:",
    values.message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  try {
    await resend.emails.send({
      from: `${siteConfig.companyNameShort} <no-reply@${new URL(siteConfig.siteUrl).hostname}>`,
      to: toEmail,
      replyTo: values.email,
      subject,
      text: bodyLines,
    });

    await resend.emails.send({
      from: `${siteConfig.companyNameShort} <no-reply@${new URL(siteConfig.siteUrl).hostname}>`,
      to: values.email,
      subject: `お問い合わせを受け付けました｜${siteConfig.companyNameShort}`,
      text: `${values.name} 様\n\nお問い合わせいただきありがとうございます。内容を確認のうえ、担当者よりご連絡いたします。\n\n${siteConfig.companyNameShort}`,
    });
  } catch (error) {
    console.error("[contact] メール送信に失敗しました", error);
    return NextResponse.json(
      { error: "送信に失敗しました" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
