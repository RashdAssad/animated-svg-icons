/**
 * Category A Icons Showcase
 * Demo page displaying all 10 simple, high-performance animated icons
 */

import { CheckmarkIcon } from '@components/CheckmarkIcon';
import { HamburgerIcon } from '@components/HamburgerIcon';
import { LoadingSpinner } from '@components/LoadingSpinner';
import { PlusMinusToggle } from '@components/PlusMinusToggle';
import { HeartIcon } from '@components/HeartIcon';
import { BellIcon } from '@components/BellIcon';
import { ThumbsUpIcon } from '@components/ThumbsUpIcon';
import { UploadArrow } from '@components/UploadArrow';
import { DownloadArrow } from '@components/DownloadArrow';
import { RefreshIcon } from '@components/RefreshIcon';
import '../styles/showcase.css';

export function CategoryAShowcase() {
  return (
    <div className="showcase-container">
      <header className="showcase-header">
        <h1>Category A Icons</h1>
        <p className="subtitle">Simple, High-Performance Animations</p>
        <div className="performance-badge">
          <span className="badge">⚡ 60fps</span>
          <span className="badge">📦 &lt;5KB each</span>
          <span className="badge">📱 Mobile Optimized</span>
        </div>
      </header>

      <div className="icons-grid" data-testid="icon-gallery">
        {/* Row 1: Basic UI */}
        <div className="icon-card">
          <div className="icon-display">
            <CheckmarkIcon size={64} />
          </div>
          <h3>Checkmark</h3>
          <p className="icon-desc">Success state indicator</p>
          <span className="duration-tag">600ms</span>
        </div>

        <div className="icon-card">
          <div className="icon-display">
            <HamburgerIcon size={64} />
          </div>
          <h3>Hamburger Menu</h3>
          <p className="icon-desc">Toggle menu state</p>
          <span className="duration-tag">300ms</span>
        </div>

        <div className="icon-card">
          <div className="icon-display">
            <LoadingSpinner size={64} />
          </div>
          <h3>Loading Spinner</h3>
          <p className="icon-desc">Pure CSS animation</p>
          <span className="duration-tag">Continuous</span>
        </div>

        <div className="icon-card">
          <div className="icon-display">
            <PlusMinusToggle size={64} />
          </div>
          <h3>Plus/Minus Toggle</h3>
          <p className="icon-desc">Expand/collapse indicator</p>
          <span className="duration-tag">250ms</span>
        </div>

        {/* Row 2: Feedback */}
        <div className="icon-card">
          <div className="icon-display">
            <HeartIcon size={64} />
          </div>
          <h3>Heart Favorite</h3>
          <p className="icon-desc">Favorite with elastic bounce</p>
          <span className="duration-tag">500ms</span>
        </div>

        <div className="icon-card">
          <div className="icon-display">
            <ThumbsUpIcon size={64} />
          </div>
          <h3>Thumbs Up</h3>
          <p className="icon-desc">Like button</p>
          <span className="duration-tag">400ms</span>
        </div>

        <div className="icon-card">
          <div className="icon-display">
            <BellIcon size={64} hasNotification={true} />
          </div>
          <h3>Bell Notification</h3>
          <p className="icon-desc">Swing animation</p>
          <span className="duration-tag">800ms</span>
        </div>

        {/* Row 3: Actions */}
        <div className="icon-card">
          <div className="icon-display">
            <UploadArrow size={64} />
          </div>
          <h3>Upload Arrow</h3>
          <p className="icon-desc">Upward motion</p>
          <span className="duration-tag">600ms</span>
        </div>

        <div className="icon-card">
          <div className="icon-display">
            <DownloadArrow size={64} />
          </div>
          <h3>Download Arrow</h3>
          <p className="icon-desc">Downward motion</p>
          <span className="duration-tag">600ms</span>
        </div>

        <div className="icon-card">
          <div className="icon-display">
            <RefreshIcon size={64} />
          </div>
          <h3>Refresh/Sync</h3>
          <p className="icon-desc">360° rotation</p>
          <span className="duration-tag">700ms</span>
        </div>
      </div>

      <footer className="showcase-footer">
        <p>✅ All 10 Category A Icons Complete</p>
        <p className="tip">💡 Click icons to trigger animations</p>
      </footer>
    </div>
  );
}
