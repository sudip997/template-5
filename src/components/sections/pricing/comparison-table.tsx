import { IconCheck, IconMinus } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import {
  comparisonGroups,
  plans,
  type ComparisonValue,
} from "./pricing-content";

function Value({ value }: { value: ComparisonValue }) {
  if (typeof value === "string") {
    return <span className="text-sm text-muted-foreground">{value}</span>;
  }

  return value ? (
    <>
      <IconCheck className="mx-auto size-4.5 text-primary" aria-hidden="true" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <IconMinus
        className="mx-auto size-4.5 text-muted-foreground/60"
        aria-hidden="true"
      />
      <span className="sr-only">Not included</span>
    </>
  );
}

/** Every feature, grouped, one column per plan. The featured plan is tinted. */
export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border bg-card">
      <table className="w-full min-w-136 table-fixed border-collapse text-left">
        <caption className="sr-only">Feature comparison by plan</caption>
        <colgroup>
          <col className="w-[34%]" />
          <col />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th
              scope="col"
              className="px-4 py-4 text-xs font-medium text-muted-foreground sm:px-6"
            >
              Features
            </th>
            {plans.map((plan) => (
              <th
                key={plan.id}
                scope="col"
                className={cn(
                  "px-2 py-4 text-center font-heading text-base font-bold",
                  plan.featured && "bg-accent/60 text-accent-foreground",
                )}
              >
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        {comparisonGroups.map((group) => (
          <tbody key={group.name}>
            <tr>
              <th
                scope="colgroup"
                colSpan={4}
                className="border-t bg-secondary/60 px-4 py-2.5 text-xs font-medium text-muted-foreground sm:px-6 dark:bg-secondary/40"
              >
                {group.name}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.label} className="border-t">
                <th
                  scope="row"
                  className="px-4 py-3.5 text-sm font-normal sm:px-6"
                >
                  {row.label}
                </th>
                {plans.map((plan) => (
                  <td
                    key={plan.id}
                    className={cn(
                      "px-2 py-3.5 text-center",
                      plan.featured && "bg-accent/40",
                    )}
                  >
                    <Value value={row.values[plan.id]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
