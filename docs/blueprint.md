# **App Name**: CampusConnect Online

## Core Features:

- SSO Login & Session Binding: Secure student and staff login using mocked institutional accounts; issue JWTs with session metadata.
- Student Presence Confidence: Collect camera/tab signals, compute presence confidence score using configurable weights, and store raw signals with timestamps.
- Randomized Check-ins: Enable teacher-initiated random challenges (click, type, liveness action) to prevent cheating; mark suspicious cases for review. Heuristics for identifying suspicious behaviour.
- Teacher Dashboard: Real-time class roster with presence data, manual check-in, resource push, focus mode activation; live number feed and CSV export.
- Secure Staff Attendance: Verify staff presence via network/device constraints and randomized liveness gestures; log all attendance events.
- Chrome Extension: Report tab focus events; respond to teacher commands (resource open, focus mode); requires student consent for monitoring.
- Auditing & Ledger: Compute and store HMACs for all attendance decisions; maintain append-only audit log with signature verification CLI.
- Analytics Dashboard: Widgets for attendance percentage, focus-time heatmaps, at-risk student lists; export to PDF/CSV.

## Style Guidelines:

- Primary color: Deep Blue (#3F51B5) for a professional and trustworthy feel, inspired by educational environments.
- Background color: Light Gray (#F5F5F5) to provide a clean and modern interface that reduces eye strain during long sessions.
- Accent color: Orange (#FF9800) for call-to-actions, highlights, and important notifications to draw user attention.
- Body and headline font: 'PT Sans' (sans-serif) for readability and a contemporary style; suitable for both headlines and body text.
- Code font: 'Source Code Pro' for displaying any code snippets within the app.
- Use consistent, professional icons for navigation and actions.
- Maintain a clean, card-based layout to compartmentalize information.
- Subtle transitions and feedback animations for a polished user experience.