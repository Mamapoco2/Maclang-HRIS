import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ReportCard({ title, hint, className = "", children }) {
  return (
    <Card className={className}>
      <CardHeader className="p-5 pb-2">
        <CardTitle className="text-base">{title}</CardTitle>
        <p className="m-0 text-sm text-muted-foreground">{hint}</p>
      </CardHeader>
      <CardContent className="p-5 pt-2">{children}</CardContent>
    </Card>
  );
}
