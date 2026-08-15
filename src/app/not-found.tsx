import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center sm:py-32">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-ink-muted">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        お探しのページが見つかりません
      </h1>
      <p className="mt-4 text-sm leading-[1.9] text-ink-secondary">
        URLが変更されたか、削除された可能性があります。以下のリンクからお探しのページをご確認ください。
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Button href="/">トップページへ</Button>
        <Button href="/deals" variant="secondary">
          M&A案件一覧へ
        </Button>
        <Button href="/contact" variant="secondary">
          お問い合わせへ
        </Button>
      </div>
    </div>
  );
}
