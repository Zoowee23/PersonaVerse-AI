/**
 * Scheduling API Routes
 * Endpoints for managing scheduled posts
 */

import { Router, Request, Response } from 'express';
import { schedulingService } from '../services/scheduling/schedulingService';

export function createSchedulingRouter(): Router {
  const router = Router();

  /**
   * GET /api/schedule
   * Get all scheduled posts
   */
  router.get('/', (req: Request, res: Response) => {
    try {
      const posts = schedulingService.getAllPosts();
      res.json({ success: true, posts });
    } catch (error) {
      console.error('[API] Failed to get scheduled posts:', error);
      res.status(500).json({ success: false, error: 'Failed to get scheduled posts' });
    }
  });

  /**
   * GET /api/schedule/:id
   * Get a specific scheduled post
   */
  router.get('/:id', (req: Request, res: Response) => {
    try {
      const post = schedulingService.getPostById(req.params.id);
      
      if (!post) {
        return res.status(404).json({ success: false, error: 'Post not found' });
      }

      res.json({ success: true, post });
    } catch (error) {
      console.error('[API] Failed to get post:', error);
      res.status(500).json({ success: false, error: 'Failed to get post' });
    }
  });

  /**
   * POST /api/schedule
   * Create a new scheduled post
   */
  router.post('/', (req: Request, res: Response) => {
    try {
      const { content, platform, scheduledDate, scheduledTime, userEmail } = req.body;

      // Validation
      if (!content || !platform || !scheduledDate || !scheduledTime || !userEmail) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: content, platform, scheduledDate, scheduledTime, userEmail',
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userEmail)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid email format',
        });
      }

      // Validate time format (HH:MM)
      const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
      if (!timeRegex.test(scheduledTime)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid time format. Use HH:MM (24-hour format)',
        });
      }

      // Create post
      const post = schedulingService.createPost({
        content,
        platform,
        scheduledDate,
        scheduledTime,
        userEmail,
      });

      res.json({ success: true, post });
    } catch (error) {
      console.error('[API] Failed to create scheduled post:', error);
      res.status(500).json({ success: false, error: 'Failed to create scheduled post' });
    }
  });

  /**
   * PUT /api/schedule/:id
   * Update a scheduled post
   */
  router.put('/:id', (req: Request, res: Response) => {
    try {
      const { content, platform, scheduledDate, scheduledTime, status } = req.body;
      
      const updates: any = {};
      if (content !== undefined) updates.content = content;
      if (platform !== undefined) updates.platform = platform;
      if (scheduledDate !== undefined) updates.scheduledDate = scheduledDate;
      if (scheduledTime !== undefined) updates.scheduledTime = scheduledTime;
      if (status !== undefined) updates.status = status;

      const post = schedulingService.updatePost(req.params.id, updates);

      if (!post) {
        return res.status(404).json({ success: false, error: 'Post not found' });
      }

      res.json({ success: true, post });
    } catch (error) {
      console.error('[API] Failed to update post:', error);
      res.status(500).json({ success: false, error: 'Failed to update post' });
    }
  });

  /**
   * DELETE /api/schedule/:id
   * Delete a scheduled post
   */
  router.delete('/:id', (req: Request, res: Response) => {
    try {
      const success = schedulingService.deletePost(req.params.id);

      if (!success) {
        return res.status(404).json({ success: false, error: 'Post not found' });
      }

      res.json({ success: true, message: 'Post deleted successfully' });
    } catch (error) {
      console.error('[API] Failed to delete post:', error);
      res.status(500).json({ success: false, error: 'Failed to delete post' });
    }
  });

  return router;
}
