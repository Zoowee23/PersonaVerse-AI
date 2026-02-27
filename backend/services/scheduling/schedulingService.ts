/**
 * Scheduling Service
 * Manages scheduled posts and sends notifications
 */

import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { emailService } from '../email/emailService';

export interface ScheduledPost {
  id: string;
  content: string;
  platform: string;
  scheduledDate: string; // ISO date string
  scheduledTime: string; // HH:MM format
  status: 'scheduled' | 'reminded' | 'sent' | 'failed';
  userEmail: string;
  createdAt: string;
  updatedAt: string;
}

export class SchedulingService {
  private dataFile: string;
  private posts: ScheduledPost[] = [];

  constructor() {
    this.dataFile = path.join(__dirname, '../../data/scheduled_posts.json');
    this.ensureDataFile();
    this.loadPosts();
    this.startScheduler();
  }

  /**
   * Ensure data directory and file exist
   */
  private ensureDataFile() {
    const dataDir = path.dirname(this.dataFile);
    
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    if (!fs.existsSync(this.dataFile)) {
      fs.writeFileSync(this.dataFile, JSON.stringify([], null, 2));
    }
  }

  /**
   * Load posts from file
   */
  private loadPosts() {
    try {
      const data = fs.readFileSync(this.dataFile, 'utf-8');
      this.posts = JSON.parse(data);
      console.log(`[Scheduling] Loaded ${this.posts.length} scheduled posts`);
    } catch (error) {
      console.error('[Scheduling] Failed to load posts:', error);
      this.posts = [];
    }
  }

  /**
   * Save posts to file
   */
  private savePosts() {
    try {
      fs.writeFileSync(this.dataFile, JSON.stringify(this.posts, null, 2));
    } catch (error) {
      console.error('[Scheduling] Failed to save posts:', error);
    }
  }

  /**
   * Create a new scheduled post
   */
  createPost(data: Omit<ScheduledPost, 'id' | 'status' | 'createdAt' | 'updatedAt'>): ScheduledPost {
    const post: ScheduledPost = {
      ...data,
      id: uuidv4(),
      status: 'scheduled',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.posts.push(post);
    this.savePosts();

    // Send confirmation email
    emailService.sendScheduleConfirmation({
      userEmail: post.userEmail,
      content: post.content,
      platform: post.platform,
      scheduledDate: new Date(post.scheduledDate),
      scheduledTime: post.scheduledTime,
    });

    console.log(`[Scheduling] Created post ${post.id} for ${post.scheduledDate} ${post.scheduledTime}`);
    return post;
  }

  /**
   * Get all posts
   */
  getAllPosts(): ScheduledPost[] {
    return this.posts;
  }

  /**
   * Get post by ID
   */
  getPostById(id: string): ScheduledPost | undefined {
    return this.posts.find(p => p.id === id);
  }

  /**
   * Update post
   */
  updatePost(id: string, updates: Partial<ScheduledPost>): ScheduledPost | null {
    const index = this.posts.findIndex(p => p.id === id);
    
    if (index === -1) {
      return null;
    }

    this.posts[index] = {
      ...this.posts[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.savePosts();
    console.log(`[Scheduling] Updated post ${id}`);
    return this.posts[index];
  }

  /**
   * Delete post
   */
  deletePost(id: string): boolean {
    const index = this.posts.findIndex(p => p.id === id);
    
    if (index === -1) {
      return false;
    }

    this.posts.splice(index, 1);
    this.savePosts();
    console.log(`[Scheduling] Deleted post ${id}`);
    return true;
  }

  /**
   * Start the scheduler (checks every minute)
   */
  private startScheduler() {
    console.log('[Scheduling] Scheduler started');
    
    // Check every minute
    setInterval(() => {
      this.checkScheduledPosts();
    }, 60000); // 60 seconds

    // Initial check
    setTimeout(() => this.checkScheduledPosts(), 5000);
  }

  /**
   * Check for posts that need notifications
   */
  private checkScheduledPosts() {
    const now = new Date();
    
    for (const post of this.posts) {
      if (post.status === 'sent' || post.status === 'failed') {
        continue;
      }

      const scheduledDateTime = this.getScheduledDateTime(post);
      const timeDiff = scheduledDateTime.getTime() - now.getTime();
      const minutesDiff = Math.floor(timeDiff / 60000);

      // Send reminder 60 minutes before
      if (minutesDiff <= 60 && minutesDiff > 55 && post.status === 'scheduled') {
        this.sendReminder(post);
      }

      // Send posting notification at scheduled time
      if (minutesDiff <= 0 && minutesDiff > -5 && post.status === 'reminded') {
        this.sendPostingNotification(post);
      }
    }
  }

  /**
   * Get scheduled date/time as Date object
   */
  private getScheduledDateTime(post: ScheduledPost): Date {
    const [hours, minutes] = post.scheduledTime.split(':').map(Number);
    const date = new Date(post.scheduledDate);
    date.setHours(hours, minutes, 0, 0);
    return date;
  }

  /**
   * Send reminder email
   */
  private async sendReminder(post: ScheduledPost) {
    console.log(`[Scheduling] Sending reminder for post ${post.id}`);
    
    const success = await emailService.sendReminder({
      userEmail: post.userEmail,
      content: post.content,
      platform: post.platform,
      scheduledDate: new Date(post.scheduledDate),
      scheduledTime: post.scheduledTime,
    });

    if (success) {
      this.updatePost(post.id, { status: 'reminded' });
    }
  }

  /**
   * Send posting notification
   */
  private async sendPostingNotification(post: ScheduledPost) {
    console.log(`[Scheduling] Sending posting notification for post ${post.id}`);
    
    const success = await emailService.sendPostingNotification({
      userEmail: post.userEmail,
      content: post.content,
      platform: post.platform,
      scheduledDate: new Date(post.scheduledDate),
      scheduledTime: post.scheduledTime,
    });

    if (success) {
      this.updatePost(post.id, { status: 'sent' });
    } else {
      this.updatePost(post.id, { status: 'failed' });
    }
  }
}

// Export singleton instance
export const schedulingService = new SchedulingService();
