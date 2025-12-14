import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CohortData {
  cohort: string;
  w0: number;
  w1: number | null;
  w2: number | null;
  w3: number | null;
  w4: number | null;
}

interface CohortTableProps {
  title: string;
  data: CohortData[];
}

function getCellColor(value: number | null) {
  if (value === null) return "bg-muted/30";
  if (value >= 40) return "bg-success/20 text-success";
  if (value >= 30) return "bg-success/10 text-success";
  if (value >= 20) return "bg-warning/10 text-warning";
  return "bg-destructive/10 text-destructive";
}

export function CohortTable({ title, data }: CohortTableProps) {
  const weeks = ["W0", "W1", "W2", "W3", "W4"];

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-2 font-medium text-muted-foreground">Cohort</th>
                {weeks.map((week) => (
                  <th key={week} className="text-center py-2 px-2 font-medium text-muted-foreground">
                    {week}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.cohort} className="border-b last:border-0">
                  <td className="py-2 px-2 font-medium">{row.cohort}</td>
                  {[row.w0, row.w1, row.w2, row.w3, row.w4].map((value, idx) => (
                    <td key={idx} className="py-2 px-2 text-center">
                      <span
                        className={cn(
                          "inline-block w-12 py-1 rounded text-xs font-medium",
                          getCellColor(value)
                        )}
                      >
                        {value !== null ? `${value}%` : "-"}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
