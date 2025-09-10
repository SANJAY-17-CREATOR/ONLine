export type Student = {
  id: string;
  name: string;
  avatar: string;
  confidence: number;
  cameraOn: boolean;
  tabFocus: number;
  flags: 'Needs Review' | 'Low Confidence' | null;
  lastCheckIn: string;
};

export const students: Student[] = [
  { id: '1', name: 'Olivia Martinez', avatar: 'https://picsum.photos/seed/1/100/100', confidence: 92, cameraOn: true, tabFocus: 85, flags: null, lastCheckIn: '2 min ago' },
  { id: '2', name: 'Benjamin Carter', avatar: 'https://picsum.photos/seed/2/100/100', confidence: 45, cameraOn: false, tabFocus: 32, flags: 'Low Confidence', lastCheckIn: '15 min ago' },
  { id: '3', name: 'Sophia Lee', avatar: 'https://picsum.photos/seed/3/100/100', confidence: 78, cameraOn: true, tabFocus: 91, flags: null, lastCheckIn: '1 min ago' },
  { id: '4', name: 'Jackson Rivera', avatar: 'https://picsum.photos/seed/4/100/100', confidence: 23, cameraOn: false, tabFocus: 15, flags: 'Needs Review', lastCheckIn: '45 min ago' },
  { id: '5', name: 'Ava Nguyen', avatar: 'https://picsum.photos/seed/5/100/100', confidence: 85, cameraOn: true, tabFocus: 78, flags: null, lastCheckIn: '5 min ago' },
  { id: '6', name: 'Ethan Wright', avatar: 'https://picsum.photos/seed/6/100/100', confidence: 65, cameraOn: false, tabFocus: 55, flags: null, lastCheckIn: '8 min ago' },
  { id: '7', name: 'Mia Thompson', avatar: 'https://picsum.photos/seed/7/100/100', confidence: 98, cameraOn: true, tabFocus: 95, flags: null, lastCheckIn: '1 min ago' },
  { id: '8', name: 'Lucas Garcia', avatar: 'https://picsum.photos/seed/8/100/100', confidence: 33, cameraOn: false, tabFocus: 20, flags: 'Needs Review', lastCheckIn: '32 min ago' },
];

export const analyticsData = {
    attendance: [
        { name: 'Mon', Present: 90, Absent: 10 },
        { name: 'Tue', Present: 85, Absent: 15 },
        { name: 'Wed', Present: 95, Absent: 5 },
        { name: 'Thu', Present: 88, Absent: 12 },
        { name: 'Fri', Present: 92, Absent: 8 },
    ],
    confidenceDistribution: [
        { name: 'High (80-100)', value: 4, fill: 'hsl(var(--chart-1))' },
        { name: 'Medium (60-79)', value: 2, fill: 'hsl(var(--chart-2))' },
        { name: 'Low (0-59)', value: 2, fill: 'hsl(var(--destructive))' },
    ],
    atRiskStudents: students.filter(s => s.confidence < 60)
};
