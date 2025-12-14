import { Smartphone, Chrome } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Platform {
  platform: string;
  users: number;
  sessions: number;
  recording: number;
}

interface PlatformTableProps {
  title: string;
  data: Platform[];
}

function getPlatformIcon(platform: string) {
  if (platform === "Chrome Ext") return <Chrome className="h-4 w-4" />;
  return <Smartphone className="h-4 w-4" />;
}

export function PlatformTable({ title, data }: PlatformTableProps) {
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
                <th className="text-left py-2 font-medium text-muted-foreground">Platform</th>
                <th className="text-right py-2 font-medium text-muted-foreground">Users</th>
                <th className="text-right py-2 font-medium text-muted-foreground">Avg Sessions</th>
                <th className="text-right py-2 font-medium text-muted-foreground">Recording %</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.platform} className="border-b last:border-0">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      {getPlatformIcon(row.platform)}
                      <span className="font-medium">{row.platform}</span>
                    </div>
                  </td>
                  <td className="py-3 text-right">{row.users.toLocaleString()}</td>
                  <td className="py-3 text-right">{row.sessions}</td>
                  <td className="py-3 text-right">
                    <span className="inline-block px-2 py-0.5 rounded bg-primary/10 text-primary font-medium">
                      {row.recording}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
