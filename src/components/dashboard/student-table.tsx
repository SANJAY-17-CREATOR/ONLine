'use client';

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
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { students, type Student } from "@/lib/data";
import { Camera, CameraOff, MoreHorizontal, FileSymlink, WandSparkles } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { useToast } from "@/hooks/use-toast";

const ConfidenceIndicator = ({ value }: { value: number }) => {
  let colorClass = "bg-primary";
  if (value < 40) colorClass = "bg-destructive";
  else if (value < 70) colorClass = "bg-accent";
  return <Progress value={value} indicatorClassName={colorClass} />;
};

const StudentActions = ({ student }: { student: Student }) => {
    const { toast } = useToast();

    const handleAction = (action: string) => {
        toast({
            title: "Action Triggered",
            description: `${action} for ${student.name}.`,
        });
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleAction("Random check-in")}>
                <WandSparkles className="mr-2 h-4 w-4" />
                Trigger Check-in
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAction("Push resource")}>
                <FileSymlink className="mr-2 h-4 w-4" />
                Push Resource
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">
                Flag for Review
              </DropdownMenuItem>
            </DropdownMenuContent>
      </DropdownMenu>
    );
};

export function StudentTable() {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Class Roster: Advanced Calculus</CardTitle>
            <CardDescription>Real-time attendance and engagement status for all students.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Student</TableHead>
                        <TableHead className="w-[200px]">Confidence Score</TableHead>
                        <TableHead className="text-center">Camera</TableHead>
                        <TableHead className="w-[150px]">Tab Focus</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Last Check-in</TableHead>
                        <TableHead className="text-right w-[50px]">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                {students.map((student) => (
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
                        <TableCell className="text-center">
                            {student.cameraOn ? <Camera className="h-5 w-5 mx-auto text-green-600" /> : <CameraOff className="h-5 w-5 mx-auto text-muted-foreground" />}
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <Progress value={student.tabFocus} />
                                <span className="text-sm font-medium text-muted-foreground">{student.tabFocus}%</span>
                            </div>
                        </TableCell>
                        <TableCell>
                            {student.flags ? (
                                <Badge variant={student.flags === 'Needs Review' ? 'destructive' : 'secondary'}>{student.flags}</Badge>
                            ) : (
                                <Badge variant="outline">Active</Badge>
                            )}
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground text-sm">{student.lastCheckIn}</TableCell>
                        <TableCell className="text-right">
                           <StudentActions student={student} />
                        </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
  );
}
