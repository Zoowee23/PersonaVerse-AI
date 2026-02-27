# Email Scheduling System - Flow Diagram

## User Journey

```
┌─────────────────────────────────────────────────────────────┐
│                    OPEN APPLICATION                          │
│                  http://localhost:3000                       │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              CLICK "DISTRIBUTION" TAB                        │
│         (Top navigation with orange-green theme)            │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│           CLICK "CONTENT CALENDAR" BUTTON                    │
│              (View selector at the top)                      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  CALENDAR VIEW OPENS                         │
│  ┌───────────────────────────────────────────────────┐      │
│  │  January 2026                    [<] [>]          │      │
│  │  ┌───┬───┬───┬───┬───┬───┬───┐                  │      │
│  │  │Sun│Mon│Tue│Wed│Thu│Fri│Sat│                  │      │
│  │  ├───┼───┼───┼───┼───┼───┼───┤                  │      │
│  │  │   │   │ 1 │ 2 │ 3 │ 4 │ 5 │                  │      │
│  │  │ 6 │ 7 │ 8 │ 9 │10 │11 │12 │                  │      │
│  │  │   │   │ ● │   │ ●●│   │   │  ← Posts         │      │
│  │  └───┴───┴───┴───┴───┴───┴───┘                  │      │
│  └───────────────────────────────────────────────────┘      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  CLICK ON A DATE                             │
│              (Any date in the calendar)                      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│            DATE DETAILS PANEL APPEARS                        │
│  ┌───────────────────────────────────────────────────┐      │
│  │  Wednesday, January 8, 2026                       │      │
│  │                        [+ Schedule Content]       │      │
│  │  ─────────────────────────────────────────────    │      │
│  │  📱 LinkedIn - 09:00                              │      │
│  │  📧 user@email.com                                │      │
│  │  🔵 Scheduled                            [🗑️]     │      │
│  │  "Check out my new blog post..."                  │      │
│  └───────────────────────────────────────────────────┘      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│          CLICK "SCHEDULE CONTENT" BUTTON                     │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                 SCHEDULE MODAL OPENS                         │
│  ┌───────────────────────────────────────────────────┐      │
│  │  Schedule Content                          [X]    │      │
│  │  Wednesday, January 8, 2026                       │      │
│  │  ─────────────────────────────────────────────    │      │
│  │  Content *                                        │      │
│  │  ┌─────────────────────────────────────────┐     │      │
│  │  │ Enter your content here...              │     │      │
│  │  │                                         │     │      │
│  │  └─────────────────────────────────────────┘     │      │
│  │                                                   │      │
│  │  Platform *                                       │      │
│  │  [LinkedIn ▼]                                     │      │
│  │                                                   │      │
│  │  ⏰ Time *                                        │      │
│  │  [09:00 ▼]                                        │      │
│  │                                                   │      │
│  │  📧 Your Email *                                  │      │
│  │  [your-email@example.com]                        │      │
│  │                                                   │      │
│  │  [Cancel]              [Schedule Post]           │      │
│  └───────────────────────────────────────────────────┘      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              FILL FORM AND SUBMIT                            │
│  • Content: "Check out my new blog post..."                 │
│  • Platform: LinkedIn                                        │
│  • Time: 09:00                                               │
│  • Email: user@email.com                                     │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              POST SENT TO BACKEND API                        │
│         POST http://localhost:3001/api/schedule              │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│            BACKEND PROCESSES REQUEST                         │
│  1. Validates data                                           │
│  2. Creates post record                                      │
│  3. Saves to scheduled_posts.json                           │
│  4. Sends confirmation email                                 │
│  5. Returns success response                                 │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│           SUCCESS! POST SCHEDULED                            │
│  • Modal closes                                              │
│  • Calendar refreshes                                        │
│  • Post appears on calendar                                  │
│  • Confirmation email sent                                   │
└─────────────────────────────────────────────────────────────┘
```

## Email Notification Flow

```
┌─────────────────────────────────────────────────────────────┐
│                POST SCHEDULED                                │
│           (e.g., for 09:00 tomorrow)                         │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│          📧 CONFIRMATION EMAIL (Immediate)                   │
│  Subject: "Content Scheduled Successfully"                   │
│  Body: Details of scheduled post                             │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ (Wait until 1 hour before)
                         ▼
┌─────────────────────────────────────────────────────────────┐
│          ⏰ REMINDER EMAIL (08:00 tomorrow)                  │
│  Subject: "Reminder: Post Scheduled in 1 Hour"              │
│  Body: Reminder with post details                            │
│  Status: Scheduled → Reminder Sent                           │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ (Wait until scheduled time)
                         ▼
┌─────────────────────────────────────────────────────────────┐
│          📧 POSTING NOTIFICATION (09:00 tomorrow)            │
│  Subject: "Time to Post Your Content!"                      │
│  Body: Full content ready to post                            │
│  Status: Reminder Sent → Posted                              │
└─────────────────────────────────────────────────────────────┘
```

## Backend Scheduler Flow

```
┌─────────────────────────────────────────────────────────────┐
│              BACKEND SERVER STARTS                           │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│         SCHEDULING SERVICE INITIALIZES                       │
│  • Loads scheduled_posts.json                               │
│  • Starts cron job (checks every minute)                    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│           EVERY MINUTE, CHECK ALL POSTS                      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│              FOR EACH POST:                                  │
│  ┌────────────────────────────────────────────┐             │
│  │ Calculate time difference                  │             │
│  │                                            │             │
│  │ If 60 minutes before:                     │             │
│  │   → Send reminder email                   │             │
│  │   → Update status to "reminded"           │             │
│  │                                            │             │
│  │ If at scheduled time:                     │             │
│  │   → Send posting notification             │             │
│  │   → Update status to "sent"               │             │
│  └────────────────────────────────────────────┘             │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

```
Frontend                    Backend                    Storage
────────                    ───────                    ───────

Calendar UI  ──GET──────>  API Routes  ──────────>  scheduled_posts.json
                           /api/schedule              (Read)
             <──JSON──────
             
Schedule     ──POST─────>  API Routes  ──────────>  scheduled_posts.json
Modal                      /api/schedule              (Write)
             <──Success───  │
                           │
                           └──────────>  Email Service
                                         (Send confirmation)

Delete       ──DELETE───>  API Routes  ──────────>  scheduled_posts.json
Button                     /api/schedule/:id          (Delete)
             <──Success───


Background                 Scheduler   ──────────>  Email Service
Process                    (Cron Job)                (Send reminders)
                           │
                           └──────────>  scheduled_posts.json
                                         (Update status)
```

## Status Lifecycle

```
┌──────────────┐
│  Scheduled   │  ← Initial state when post is created
│   (Blue)     │
└──────┬───────┘
       │
       │ (1 hour before scheduled time)
       ▼
┌──────────────┐
│   Reminded   │  ← Reminder email sent
│  (Yellow)    │
└──────┬───────┘
       │
       │ (At scheduled time)
       ▼
┌──────────────┐
│    Sent      │  ← Posting notification sent
│   (Green)    │
└──────────────┘

       OR

┌──────────────┐
│   Failed     │  ← Email sending failed
│    (Red)     │
└──────────────┘
```

---

This diagram shows the complete flow from opening the app to receiving email notifications!
