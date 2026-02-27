/**
 * Content Calendar Component
 * Month view calendar for scheduling and tracking content
 */

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Plus, X, Clock, Mail, Trash2 } from 'lucide-react';

export type ContentStatus = 'scheduled' | 'reminded' | 'sent' | 'failed';

export interface ScheduledContent {
  id: string;
  content: string;
  platform: string;
  scheduledDate: string;
  scheduledTime: string;
  status: ContentStatus;
  userEmail: string;
  createdAt: string;
  updatedAt: string;
}

const API_BASE_URL = 'http://localhost:3001';

// Generate time slots (every 30 minutes)
const generateTimeSlots = (): string[] => {
  const slots: string[] = [];
  for (let hour = 0; hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const h = hour.toString().padStart(2, '0');
      const m = minute.toString().padStart(2, '0');
      slots.push(`${h}:${m}`);
    }
  }
  return slots;
};

const TIME_SLOTS = generateTimeSlots();

const PLATFORMS = [
  'LinkedIn',
  'Twitter',
  'Instagram',
  'Facebook',
  'YouTube',
  'Medium',
  'Blog',
  'Newsletter',
];

export const ContentCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [contents, setContents] = useState<ScheduledContent[]>([]);
  const [loading, setLoading] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  
  // Form state
  const [formContent, setFormContent] = useState('');
  const [formPlatform, setFormPlatform] = useState('LinkedIn');
  const [formTime, setFormTime] = useState('09:00');
  const [formEmail, setFormEmail] = useState('');
  const [formError, setFormError] = useState('');

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const statusColors: Record<ContentStatus, string> = {
    scheduled: 'bg-blue-500',
    reminded: 'bg-yellow-500',
    sent: 'bg-green-500',
    failed: 'bg-red-500',
  };

  const statusLabels: Record<ContentStatus, string> = {
    scheduled: 'Scheduled',
    reminded: 'Reminder Sent',
    sent: 'Posted',
    failed: 'Failed',
  };

  // Load scheduled posts on mount
  useEffect(() => {
    loadScheduledPosts();
  }, []);

  // Load scheduled posts from backend
  const loadScheduledPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/schedule`);
      const data = await response.json();
      
      if (data.success) {
        setContents(data.posts);
      } else {
        console.error('Failed to load posts:', data.error);
      }
    } catch (error) {
      console.error('Failed to load scheduled posts:', error);
    } finally {
      setLoading(false);
    }
  };

  // Create new scheduled post
  const handleSchedulePost = async () => {
    if (!selectedDate) return;

    // Validation
    if (!formContent.trim()) {
      setFormError('Content is required');
      return;
    }
    if (!formEmail.trim()) {
      setFormError('Email is required');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formEmail)) {
      setFormError('Invalid email format');
      return;
    }

    try {
      setLoading(true);
      setFormError('');

      const scheduledDate = new Date(selectedDate);
      scheduledDate.setHours(0, 0, 0, 0);

      const response = await fetch(`${API_BASE_URL}/api/schedule`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: formContent,
          platform: formPlatform,
          scheduledDate: scheduledDate.toISOString().split('T')[0],
          scheduledTime: formTime,
          userEmail: formEmail,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Reload posts
        await loadScheduledPosts();
        
        // Reset form
        setFormContent('');
        setFormPlatform('LinkedIn');
        setFormTime('09:00');
        setFormEmail('');
        setShowScheduleModal(false);
        
        alert('Post scheduled successfully! You will receive email notifications.');
      } else {
        setFormError(data.error || 'Failed to schedule post');
      }
    } catch (error) {
      console.error('Failed to schedule post:', error);
      setFormError('Failed to schedule post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Delete scheduled post
  const handleDeletePost = async (postId: string) => {
    if (!confirm('Are you sure you want to delete this scheduled post?')) {
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/schedule/${postId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        await loadScheduledPosts();
        alert('Post deleted successfully');
      } else {
        alert(data.error || 'Failed to delete post');
      }
    } catch (error) {
      console.error('Failed to delete post:', error);
      alert('Failed to delete post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get days in month
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  // Get first day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  // Navigate months
  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  // Get contents for a specific date
  const getContentsForDate = (day: number) => {
    const dateStr = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    ).toISOString().split('T')[0];

    return contents.filter(content => 
      content.scheduledDate === dateStr
    );
  };

  // Generate calendar days
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const calendarDays: (number | null)[] = [];

  // Add empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  // Add days of month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const handleDateClick = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(date);
  };

  const openScheduleModal = () => {
    setShowScheduleModal(true);
    setFormError('');
  };

  const closeScheduleModal = () => {
    setShowScheduleModal(false);
    setFormContent('');
    setFormPlatform('LinkedIn');
    setFormTime('09:00');
    setFormError('');
  };

  return (
    <div className="space-y-6">
      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-theme-card-bg rounded-lg p-6 shadow-xl">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
            <p className="mt-4 text-theme-text-primary">Loading...</p>
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {showScheduleModal && selectedDate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-theme-card-bg rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-theme-text-primary">Schedule Content</h3>
                  <p className="text-sm text-theme-text-secondary mt-1">
                    {selectedDate.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
                <button
                  onClick={closeScheduleModal}
                  className="p-2 hover:bg-theme-hover rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-theme-text-primary" />
                </button>
              </div>

              {/* Form */}
              <div className="space-y-4">
                {/* Content */}
                <div>
                  <label className="block text-sm font-medium text-theme-text-primary mb-2">
                    Content *
                  </label>
                  <textarea
                    value={formContent}
                    onChange={(e) => setFormContent(e.target.value)}
                    placeholder="Enter your content here..."
                    rows={6}
                    className="input-field resize-none"
                  />
                </div>

                {/* Platform */}
                <div>
                  <label className="block text-sm font-medium text-theme-text-primary mb-2">
                    Platform *
                  </label>
                  <select
                    value={formPlatform}
                    onChange={(e) => setFormPlatform(e.target.value)}
                    className="input-field"
                  >
                    {PLATFORMS.map(platform => (
                      <option key={platform} value={platform}>
                        {platform}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm font-medium text-theme-text-primary mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Time *
                  </label>
                  <select
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    className="input-field"
                  >
                    {TIME_SLOTS.map(time => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-theme-text-primary mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Your Email *
                  </label>
                  <input
                    type="email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="your-email@example.com"
                    className="input-field"
                  />
                  <p className="text-xs text-theme-text-secondary mt-1">
                    You'll receive notifications at this email
                  </p>
                </div>

                {/* Error Message */}
                {formError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-sm text-red-800">{formError}</p>
                  </div>
                )}

                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📧</span>
                    <div className="text-sm text-blue-800">
                      <strong>Email Notifications:</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        <li>Confirmation email when scheduled</li>
                        <li>Reminder 1 hour before posting time</li>
                        <li>Notification at posting time</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={closeScheduleModal}
                  className="flex-1 px-6 py-3 border-2 border-theme-border rounded-lg text-theme-text-primary hover:bg-theme-hover transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSchedulePost}
                  disabled={loading}
                  className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Schedule Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-primary-500" />
          <h2 className="text-2xl font-bold text-theme-text-primary">
            Content Calendar
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={previousMonth}
            className="p-2 hover:bg-theme-hover rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-theme-text-primary" />
          </button>
          <div className="px-4 py-2 bg-theme-surface border border-theme-border rounded-lg">
            <span className="font-semibold text-theme-text-primary">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </span>
          </div>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-theme-hover rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-theme-text-primary" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 p-4 bg-theme-surface border border-theme-border rounded-lg">
        {Object.entries(statusLabels).map(([status, label]) => (
          <div key={status} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${statusColors[status as ContentStatus]}`} />
            <span className="text-sm text-theme-text-secondary">{label}</span>
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="card">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-semibold text-theme-text-secondary py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} className="aspect-square" />;
            }

            const dayContents = getContentsForDate(day);
            const isToday = 
              day === new Date().getDate() &&
              currentDate.getMonth() === new Date().getMonth() &&
              currentDate.getFullYear() === new Date().getFullYear();

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                className={`
                  aspect-square p-2 rounded-lg border-2 transition-all
                  ${isToday 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-theme-border hover:border-theme-border/60 bg-theme-surface'
                  }
                  hover:shadow-md
                `}
              >
                <div className="text-sm font-semibold text-theme-text-primary mb-1">
                  {day}
                </div>
                <div className="space-y-1">
                  {dayContents.slice(0, 3).map(content => (
                    <div
                      key={content.id}
                      className={`w-full h-1 rounded-full ${statusColors[content.status]}`}
                      title={`${content.platform} - ${content.scheduledTime}`}
                    />
                  ))}
                  {dayContents.length > 3 && (
                    <div className="text-xs text-theme-text-secondary">
                      +{dayContents.length - 3}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Date Details */}
      {selectedDate && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-theme-text-primary">
              {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h3>
            <button 
              onClick={openScheduleModal}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Schedule Content
            </button>
          </div>

          {getContentsForDate(selectedDate.getDate()).length > 0 ? (
            <div className="space-y-3">
              {getContentsForDate(selectedDate.getDate()).map(content => (
                <div
                  key={content.id}
                  className="p-4 bg-theme-bg-tertiary rounded-lg border border-theme-border"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-theme-text-primary">
                          {content.platform}
                        </span>
                        <span className="text-sm text-theme-text-secondary">
                          at {content.scheduledTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-theme-text-secondary">
                        <Mail className="w-3 h-3" />
                        {content.userEmail}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${statusColors[content.status]}`} />
                        <span className="text-sm text-theme-text-secondary">
                          {statusLabels[content.status]}
                        </span>
                      </div>
                      <button
                        onClick={() => handleDeletePost(content.id)}
                        className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/20 rounded transition-colors"
                        title="Delete post"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-theme-text-secondary line-clamp-3 mt-2">
                    {content.content}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-theme-text-tertiary mx-auto mb-3" />
              <p className="text-theme-text-secondary mb-4">No content scheduled for this date</p>
              <button 
                onClick={openScheduleModal}
                className="btn-primary inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Schedule Content
              </button>
            </div>
          )}
        </div>
      )}

      {/* Info Box */}
      <div className="bg-gradient-to-r from-orange-50 to-green-50 dark:from-orange-900/20 dark:to-green-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <span className="text-2xl">📅</span>
          <div className="text-sm text-theme-text-primary">
            <strong>How it works:</strong>
            <ul className="list-disc list-inside mt-2 space-y-1 text-theme-text-secondary">
              <li>Click on any date to view scheduled posts</li>
              <li>Click "Schedule Content" to add a new post</li>
              <li>You'll receive email notifications before posting time</li>
              <li>Configure your email in backend/.env file (EMAIL_USER and EMAIL_PASSWORD)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
