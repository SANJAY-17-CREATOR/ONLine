import { AppShell } from '@/components/app-shell';
import { PageHeader } from '@/components/page-header';
import { AtRiskStudents } from '@/components/analytics/at-risk-students';
import { AttendanceChart } from '@/components/analytics/attendance-chart';
import { ConfidenceDistributionChart } from '@/components/analytics/confidence-distribution-chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AnalyticsPage() {
  return (
    <AppShell>
      <main className="flex-1 space-y-8 p-4 md:p-8">
        <PageHeader title="Analytics" />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Weekly Attendance</CardTitle>
                    <CardDescription>Present vs. Absent students over the past week.</CardDescription>
                </CardHeader>
                <CardContent>
                    <AttendanceChart />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Confidence Distribution</CardTitle>
                    <CardDescription>Live breakdown of student confidence levels.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ConfidenceDistributionChart />
                </CardContent>
            </Card>
        </div>

        <AtRiskStudents />

      </main>
    </AppShell>
  );
}
