import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { analyticsData } from "@/lib/data";
import { Progress } from "@/components/ui/progress";

const ConfidenceIndicator = ({ value }: { value: number }) => {
    let colorClass = "bg-primary";
    if (value < 40) colorClass = "bg-destructive";
    else if (value < 70) colorClass = "bg-accent";
    return <Progress value={value} indicatorClassName={colorClass} />;
};

export function AtRiskStudents() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>At-Risk Students</CardTitle>
        <CardDescription>
          Students with consistently low confidence scores or multiple flags.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Avg. Confidence</TableHead>
              <TableHead>Avg. Tab Focus</TableHead>
              <TableHead className="text-right">Flags</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {analyticsData.atRiskStudents.map((student) => (
              <TableRow key={student.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={student.avatar} alt={student.name} />
                      <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{student.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-2">
                        <ConfidenceIndicator value={student.confidence} />
                        <span className="text-sm font-medium text-muted-foreground">{student.confidence}%</span>
                    </div>
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-2">
                        <Progress value={student.tabFocus} />
                        <span className="text-sm font-medium text-muted-foreground">{student.tabFocus}%</span>
                    </div>
                </TableCell>
                <TableCell className="text-right font-medium text-destructive">
                  {student.flags}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
