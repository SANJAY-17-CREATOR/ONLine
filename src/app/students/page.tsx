import { AppShell } from '@/components/app-shell';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function StudentsPage() {
  return (
    <AppShell>
      <main className="flex-1 space-y-8 p-4 md:p-8">
        <PageHeader title="Students" />
        <Card className="flex h-96 items-center justify-center">
            <CardHeader className="text-center">
                <CardTitle>Student Management Coming Soon</CardTitle>
            </CardHeader>
        </Card>
      </main>
    </AppShell>
  );
}
