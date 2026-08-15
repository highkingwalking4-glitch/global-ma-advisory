"use client";

export type DealFilterValues = {
  country: string;
  industry: string;
  transactionType: string;
  status: string;
};

const ALL = "すべて";

export function DealFilter({
  values,
  options,
  onChange,
}: {
  values: DealFilterValues;
  options: {
    countries: string[];
    industries: string[];
    transactionTypes: string[];
    statuses: string[];
  };
  onChange: (values: DealFilterValues) => void;
}) {
  const fields: {
    key: keyof DealFilterValues;
    label: string;
    items: string[];
  }[] = [
    { key: "country", label: "国・地域", items: options.countries },
    { key: "industry", label: "業種", items: options.industries },
    {
      key: "transactionType",
      label: "取引形態",
      items: options.transactionTypes,
    },
    { key: "status", label: "案件ステータス", items: options.statuses },
  ];

  return (
    <div className="rounded-lg border border-border bg-surface p-6">
      <p className="text-sm font-semibold text-ink">絞り込み条件</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fields.map((field) => (
          <label key={field.key} className="block text-sm">
            <span className="text-xs text-ink-muted">{field.label}</span>
            <select
              className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-ink focus:border-border-strong focus:outline-none"
              value={values[field.key]}
              onChange={(event) =>
                onChange({ ...values, [field.key]: event.target.value })
              }
            >
              <option value={ALL}>{ALL}</option>
              {field.items.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </div>
  );
}

export { ALL as ALL_FILTER_VALUE };
