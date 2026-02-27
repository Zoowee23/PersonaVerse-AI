# Quick Start: Email Scheduling Feature 🚀

## Where to Find It

The email scheduling feature is located in:
**Distribution Tab → Content Calendar**

## Visual Guide

```
App Homepage
    ↓
Click "Distribution" tab (top navigation)
    ↓
Click "Content Calendar" button
    ↓
You'll see the calendar! 📅
```

## 3-Step Setup

### 1️⃣ Configure Email (One-time)
Open `backend/.env` and add:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

### 2️⃣ Schedule Your First Post
1. Click any date on the calendar
2. Click "Schedule Content" button
3. Fill the form:
   - Content: Your post text
   - Platform: LinkedIn, Twitter, etc.
   - Time: Pick from dropdown
   - Email: Your email address
4. Click "Schedule Post"

### 3️⃣ Get Notifications
You'll receive 3 emails:
- ✅ Confirmation (immediately)
- ⏰ Reminder (1 hour before)
- 📧 Posting time (at scheduled time)

## What You Can Do

✅ Schedule posts for any future date
✅ Choose from 8 platforms
✅ Set specific time (30-min intervals)
✅ View all scheduled posts
✅ Delete scheduled posts
✅ Track status (Scheduled → Reminded → Posted)

## Example Use Case

**Scenario**: You want to post on LinkedIn tomorrow at 9:00 AM

1. Click tomorrow's date
2. Click "Schedule Content"
3. Enter your LinkedIn post
4. Select "LinkedIn" platform
5. Choose "09:00" time
6. Enter your email
7. Click "Schedule Post"

**Result**: 
- You get confirmation email now
- You get reminder at 8:00 AM tomorrow
- You get posting notification at 9:00 AM tomorrow

## Status Colors

- 🔵 Blue = Scheduled (waiting)
- 🟡 Yellow = Reminder sent
- 🟢 Green = Posted
- 🔴 Red = Failed

## Pro Tips

💡 Schedule multiple posts for the same day
💡 Use different platforms for different content
💡 Set reminders for peak engagement times
💡 Check calendar regularly to track your content pipeline

## Need Help?

Check `EMAIL_SCHEDULING_UI_COMPLETE.md` for detailed documentation.

---

**That's it! Start scheduling your content now! 🎉**
