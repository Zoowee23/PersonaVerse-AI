# Content Scheduling & Email Integration - Implementation Plan

## Overview
Implementing a practical content scheduling system with email notifications and a framework for future platform integrations.

## Phase 1: Email Service Setup ✅ (Implementing Now)

### Email Configuration
- **Service**: Nodemailer with Gmail/SMTP
- **Features**:
  - Schedule confirmation emails
  - Reminder emails (1 hour before, at scheduled time)
  - Content preview in email
  - Direct links to formatted content

### Environment Variables Needed
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=PersonaVerse AI <your-email@gmail.com>
```

## Phase 2: Enhanced Calendar ✅ (Implementing Now)

### Features
- Drag-and-drop scheduling
- Time picker (hour and minute)
- Timezone support (IST default)
- Visual status indicators
- Click to edit/reschedule
- Multi-day view options

### UI Components
- Date picker modal
- Time selector
- Drag-and-drop handlers
- Schedule confirmation dialog

## Phase 3: Backend Scheduling System ✅ (Implementing Now)

### Data Structure
```typescript
interface ScheduledPost {
  id: string;
  content: string;
  platform: string;
  scheduledDate: Date;
  scheduledTime: string; // HH:MM format
  status: 'scheduled' | 'sent' | 'failed' | 'draft';
  emailSent: boolean;
  reminderSent: boolean;
  userEmail: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Storage
- JSON file-based (for now)
- Easy to migrate to database later

### Scheduler
- Check every minute for due posts
- Send email notifications
- Update status

## Phase 4: Platform Integration Framework 🔄 (Future)

### Architecture
```typescript
interface PlatformConnector {
  platform: 'linkedin' | 'youtube' | 'twitter' | 'instagram';
  authenticate(): Promise<void>;
  post(content: string, media?: File): Promise<void>;
  isAuthenticated(): boolean;
}
```

### OAuth Flow (Future Implementation)
1. User clicks "Connect LinkedIn"
2. Redirect to platform OAuth
3. Store access token securely
4. Enable direct posting

### Platform Requirements

**LinkedIn:**
- OAuth 2.0 setup
- App registration on LinkedIn Developer Portal
- Permissions: w_member_social
- Free tier available

**YouTube:**
- Google Cloud Project
- YouTube Data API v3
- OAuth 2.0 consent screen
- Free tier available

**Twitter (X):**
- Developer account (now paid)
- OAuth 2.0 setup
- Basic tier: $100/month

**Instagram:**
- Facebook Business account
- Instagram Business/Creator account
- Facebook Developer App
- Graph API access

## What We're Implementing Now

### 1. Email Service
- ✅ Nodemailer setup
- ✅ Gmail SMTP configuration
- ✅ Email templates
- ✅ Schedule confirmation
- ✅ Reminder notifications

### 2. Enhanced Calendar
- ✅ Drag-and-drop
- ✅ Time picker
- ✅ Edit scheduled posts
- ✅ Visual improvements
- ✅ Status management

### 3. Backend API
- ✅ POST /api/schedule - Create scheduled post
- ✅ GET /api/schedule - Get all scheduled posts
- ✅ PUT /api/schedule/:id - Update scheduled post
- ✅ DELETE /api/schedule/:id - Delete scheduled post
- ✅ Background scheduler service

### 4. Frontend Integration
- ✅ Schedule modal with time picker
- ✅ Drag-and-drop calendar
- ✅ Email input for notifications
- ✅ Status indicators
- ✅ Edit/delete functionality

## User Workflow

### Scheduling Content
1. Create/generate content
2. Click "Schedule" on calendar date
3. Select time (hour:minute)
4. Enter email for notifications
5. Confirm schedule
6. Receive confirmation email

### Receiving Notifications
1. **1 hour before**: Reminder email with content preview
2. **At scheduled time**: "Time to post!" email with:
   - Full content
   - Platform-specific formatting
   - Direct copy-paste ready
   - Links to platforms

### Posting Content
1. Receive email notification
2. Click platform link in email
3. Content is pre-formatted
4. Copy and paste to platform
5. Mark as posted in calendar

## Future Enhancements

### Phase 5: Direct Platform Posting (Future)
- OAuth integration for each platform
- Automatic posting at scheduled time
- Post status tracking
- Analytics integration

### Phase 6: Advanced Features (Future)
- Bulk scheduling
- Content queue management
- A/B testing
- Performance analytics
- Team collaboration
- Approval workflows

## Technical Notes

### Email Service
- Using Nodemailer (free, reliable)
- Gmail SMTP (easy setup with app password)
- Alternative: SendGrid, AWS SES, Mailgun

### Scheduler
- Node.js setInterval (simple, works for MVP)
- Alternative: node-cron, Bull queue (for scale)

### Storage
- JSON file (simple, no database needed)
- Easy migration path to MongoDB/PostgreSQL

### Security
- Email credentials in .env
- No passwords stored
- OAuth tokens encrypted (future)

## Setup Instructions

### 1. Gmail App Password
1. Go to Google Account settings
2. Security → 2-Step Verification
3. App passwords → Generate
4. Copy password to .env

### 2. Environment Variables
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password
EMAIL_FROM=PersonaVerse AI <your-email@gmail.com>
```

### 3. Test Email
- Backend will send test email on startup
- Check spam folder if not received

## Limitations & Workarounds

### Current Limitations
- No direct platform posting (requires OAuth setup)
- Email-based notifications only
- Manual posting to platforms

### Workarounds
- Email contains formatted content
- One-click copy to clipboard
- Direct links to platform posting pages
- Content preview in email

### Future Solutions
- OAuth integration per platform
- Automated posting
- Status tracking
- Analytics

## Cost Considerations

### Free Tier
- ✅ Nodemailer: Free
- ✅ Gmail SMTP: Free (500 emails/day)
- ✅ File storage: Free

### Paid Options (Future)
- SendGrid: $15/month (40k emails)
- AWS SES: $0.10 per 1000 emails
- LinkedIn API: Free
- YouTube API: Free
- Twitter API: $100/month
- Instagram API: Free (with Facebook Business)

## Timeline

### Now (30 minutes)
- Email service setup
- Enhanced calendar UI
- Backend scheduling API
- Basic notifications

### Later (When Needed)
- OAuth setup per platform
- Direct posting
- Advanced analytics
- Team features

## Success Metrics

### MVP Success
- ✅ Can schedule posts with date/time
- ✅ Receive email notifications
- ✅ Drag-and-drop calendar works
- ✅ Content formatted for platforms
- ✅ Easy copy-paste workflow

### Future Success
- Direct posting to platforms
- 90%+ delivery rate
- <5 second posting time
- Analytics integration
- Team collaboration

## Conclusion

We're implementing a **practical scheduling system** that:
1. Works immediately (no OAuth setup needed)
2. Provides email notifications
3. Has professional calendar UI
4. Formats content for platforms
5. Can be extended for direct posting later

This approach gives you a working system now while maintaining a clear path to full automation in the future.
