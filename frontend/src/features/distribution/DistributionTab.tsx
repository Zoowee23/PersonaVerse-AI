/**
 * Distribution Tab (Content Calendar)
 * Schedule and manage your content posts
 */

import React from 'react';
import { Calendar } from 'lucide-react';
import { ContentCalendar } from './ContentCalendar';

export const DistributionTab: React.FC = () => {
  return (
    <div className="min-h-screen bg-theme-bg-primary p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-theme-text-primary">
              Content Calendar
            </h1>
          </div>
          <p className="text-theme-text-secondary">
            Schedule and manage your content posts across platforms
          </p>
        </div>

        {/* Content Calendar */}
        <ContentCalendar />
      </div>
    </div>
  );
};
