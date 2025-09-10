import { AppShell } from '@/components/app-shell';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { OverviewCards } from '@/components/dashboard/overview-cards';
import { StudentTable } from '@/components/dashboard/student-table';

export default function DashboardPage() {
  return (
    <AppShell>
      <main className="flex-1 space-y-8 p-4 md:p-8">
        <PageHeader title="Dashboard">
          <Button>
            <Download className="mr-2" />
            Export CSV
          </Button>
        </PageHeader>
        
        <OverviewCards />

        <StudentTable />
      </main>
    </AppShell>
  );
}
