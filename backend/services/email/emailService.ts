/**
 * Email Service
 * Handles sending email notifications for scheduled posts
 */

import nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export interface ScheduledPostEmail {
  userEmail: string;
  content: string;
  platform: string;
  scheduledDate: Date;
  scheduledTime: string;
}

export class EmailService {
  private transporter: Transporter | null = null;
  private isConfigured: boolean = false;

  constructor() {
    this.initialize();
  }

  private initialize() {
    const emailUser = process.env.EMAIL_USER?.trim();
    const emailPassword = process.env.EMAIL_PASSWORD?.trim().replace(/\s/g, ''); // Remove all spaces
    const emailService = process.env.EMAIL_SERVICE || 'gmail';

    if (!emailUser || !emailPassword) {
      console.log('[Email] ⚠️  Email not configured. Set EMAIL_USER and EMAIL_PASSWORD in .env');
      return;
    }

    try {
      this.transporter = nodemailer.createTransport({
        service: emailService,
        auth: {
          user: emailUser,
          pass: emailPassword,
        },
      });

      this.isConfigured = true;
      console.log('[Email] ✓ Email service configured');
    } catch (error) {
      console.error('[Email] Failed to initialize:', error);
    }
  }

  /**
   * Send email
   */
  async sendEmail(options: EmailOptions): Promise<boolean> {
    if (!this.isConfigured || !this.transporter) {
      console.log('[Email] Email not configured, skipping send');
      return false;
    }

    try {
      const from = process.env.EMAIL_FROM || process.env.EMAIL_USER;
      
      await this.transporter.sendMail({
        from,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text || options.html.replace(/<[^>]*>/g, ''),
      });

      console.log(`[Email] Sent to ${options.to}: ${options.subject}`);
      return true;
    } catch (error) {
      console.error('[Email] Failed to send:', error);
      return false;
    }
  }

  /**
   * Send schedule confirmation email
   */
  async sendScheduleConfirmation(data: ScheduledPostEmail): Promise<boolean> {
    const { userEmail, content, platform, scheduledDate, scheduledTime } = data;

    const dateStr = scheduledDate.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #f97316 0%, #22c55e 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .post-content { background: white; padding: 20px; border-left: 4px solid #f97316; margin: 20px 0; border-radius: 5px; }
          .schedule-info { background: #fef3c7; padding: 15px; border-radius: 5px; margin: 20px 0; }
          .button { display: inline-block; background: linear-gradient(135deg, #f97316 0%, #fb923c 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 5px; }
          .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📅 Post Scheduled Successfully!</h1>
          </div>
          <div class="content">
            <p>Hi there! 👋</p>
            <p>Your post has been scheduled for <strong>${platform}</strong>.</p>
            
            <div class="schedule-info">
              <strong>📆 Scheduled for:</strong><br>
              ${dateStr} at ${scheduledTime} IST
            </div>

            <div class="post-content">
              <strong>📝 Your Content:</strong><br><br>
              ${content.substring(0, 300)}${content.length > 300 ? '...' : ''}
            </div>

            <p><strong>What happens next?</strong></p>
            <ul>
              <li>You'll receive a reminder email 1 hour before</li>
              <li>At the scheduled time, you'll get the full content ready to post</li>
              <li>The content will be pre-formatted for ${platform}</li>
            </ul>

            <p style="text-align: center; margin-top: 30px;">
              <a href="http://localhost:3000" class="button">View Calendar</a>
            </p>
          </div>
          <div class="footer">
            <p>PersonaVerse AI - Digital Identity System</p>
            <p>This is an automated email. Please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: userEmail,
      subject: `✅ Post Scheduled for ${platform} - ${dateStr}`,
      html,
    });
  }

  /**
   * Send reminder email (1 hour before)
   */
  async sendReminder(data: ScheduledPostEmail): Promise<boolean> {
    const { userEmail, content, platform, scheduledDate, scheduledTime } = data;

    const dateStr = scheduledDate.toLocaleDateString('en-IN', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #fb923c 0%, #fbbf24 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .post-content { background: white; padding: 20px; border-left: 4px solid #fb923c; margin: 20px 0; border-radius: 5px; }
          .alert { background: #fef3c7; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #f59e0b; }
          .button { display: inline-block; background: linear-gradient(135deg, #fb923c 0%, #fbbf24 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 5px; }
          .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>⏰ Reminder: Post in 1 Hour!</h1>
          </div>
          <div class="content">
            <div class="alert">
              <strong>⚠️ Your scheduled post is coming up soon!</strong><br>
              ${dateStr} at ${scheduledTime} IST
            </div>

            <p>Get ready to post to <strong>${platform}</strong>!</p>

            <div class="post-content">
              <strong>📝 Content Preview:</strong><br><br>
              ${content.substring(0, 200)}${content.length > 200 ? '...' : ''}
            </div>

            <p><strong>Next steps:</strong></p>
            <ul>
              <li>You'll receive the full content at ${scheduledTime}</li>
              <li>Content will be pre-formatted for ${platform}</li>
              <li>Just copy and paste to post!</li>
            </ul>

            <p style="text-align: center; margin-top: 30px;">
              <a href="http://localhost:3000" class="button">View in Calendar</a>
            </p>
          </div>
          <div class="footer">
            <p>PersonaVerse AI - Digital Identity System</p>
          </div>
        </div>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: userEmail,
      subject: `⏰ Reminder: Post to ${platform} in 1 hour`,
      html,
    });
  }

  /**
   * Send posting notification (at scheduled time)
   */
  async sendPostingNotification(data: ScheduledPostEmail): Promise<boolean> {
    const { userEmail, content, platform } = data;

    // Platform-specific links
    const platformLinks: Record<string, string> = {
      linkedin: 'https://www.linkedin.com/feed/',
      twitter: 'https://twitter.com/compose/tweet',
      instagram: 'https://www.instagram.com/',
      facebook: 'https://www.facebook.com/',
      youtube: 'https://studio.youtube.com/',
    };

    const platformLink = platformLinks[platform.toLowerCase()] || '#';

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #22c55e 0%, #10b981 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
          .post-content { background: white; padding: 20px; border: 2px solid #22c55e; margin: 20px 0; border-radius: 5px; }
          .copy-button { background: #f3f4f6; padding: 10px; border-radius: 5px; margin-top: 10px; font-family: monospace; font-size: 12px; }
          .button { display: inline-block; background: linear-gradient(135deg, #22c55e 0%, #10b981 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 10px 5px; }
          .button-secondary { background: linear-gradient(135deg, #f97316 0%, #fb923c 100%); }
          .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🚀 Time to Post!</h1>
          </div>
          <div class="content">
            <p><strong>Your scheduled post is ready for ${platform}!</strong></p>

            <div class="post-content">
              <strong>📝 Your Content (Pre-formatted for ${platform}):</strong><br><br>
              ${content}
            </div>

            <p><strong>How to post:</strong></p>
            <ol>
              <li>Click the button below to open ${platform}</li>
              <li>Copy the content above</li>
              <li>Paste and post!</li>
            </ol>

            <p style="text-align: center; margin-top: 30px;">
              <a href="${platformLink}" class="button" target="_blank">Open ${platform}</a>
              <a href="http://localhost:3000" class="button button-secondary">View Calendar</a>
            </p>

            <p style="color: #6b7280; font-size: 14px; margin-top: 20px;">
              💡 <strong>Tip:</strong> The content above is already formatted for ${platform}. 
              Just copy and paste it directly!
            </p>
          </div>
          <div class="footer">
            <p>PersonaVerse AI - Digital Identity System</p>
          </div>
        </div>
      </body>
      </html>
    `;

    return this.sendEmail({
      to: userEmail,
      subject: `🚀 Time to Post to ${platform}!`,
      html,
    });
  }

  /**
   * Check if email is configured
   */
  isEmailConfigured(): boolean {
    return this.isConfigured;
  }
}

// Export singleton instance
export const emailService = new EmailService();
