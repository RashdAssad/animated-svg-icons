/**
 * Main App Component
 * Showcases all animated icons with performance monitoring
 */

import { useState } from 'react';
import { CategoryAShowcase } from './demos/CategoryAShowcase';
// SaaS Icons
import { DashboardIcon } from './components/DashboardIcon';
import { ChartBarIcon } from './components/ChartBarIcon';
import { ChartLineIcon } from './components/ChartLineIcon';
import { ChartPieIcon } from './components/ChartPieIcon';
import { GrowthArrowIcon } from './components/GrowthArrowIcon';
import { UserIcon } from './components/UserIcon';
import { UserGroupIcon } from './components/UserGroupIcon';
import { UserAddIcon } from './components/UserAddIcon';
import { UserPermissionsIcon } from './components/UserPermissionsIcon';
import { DatabaseIcon } from './components/DatabaseIcon';
import { CloudSyncIcon } from './components/CloudSyncIcon';
import { ExportDataIcon } from './components/ExportDataIcon';
import { ImportDataIcon } from './components/ImportDataIcon';
import { ReportsIcon } from './components/ReportsIcon';
import { SettingsIcon } from './components/SettingsIcon';
import { AnalyticsIcon } from './components/AnalyticsIcon';

// E-commerce Icons (NEW)
import { ShoppingCartIcon } from './components/ShoppingCartIcon';
import { CreditCardIcon } from './components/CreditCardIcon';
import { DeliveryTruckIcon } from './components/DeliveryTruckIcon';
import { WishlistHeartIcon } from './components/WishlistHeartIcon';
import { TagIcon } from './components/TagIcon';

// Communication Icons (NEW)
import { EmailIcon } from './components/EmailIcon';
import { ChatBubbleIcon } from './components/ChatBubbleIcon';
import { PhoneIcon } from './components/PhoneIcon';
import { VideoCallIcon } from './components/VideoCallIcon';
import { MicrophoneIcon } from './components/MicrophoneIcon';

// Media Controls Icons (NEW)
import { VolumeIcon } from './components/VolumeIcon';
import { CameraIcon } from './components/CameraIcon';
import { StopIcon } from './components/StopIcon';
import { SkipIcon } from './components/SkipIcon';
import { FullscreenIcon } from './components/FullscreenIcon';

// Navigation Icons (NEW)
import { LocationPinIcon } from './components/LocationPinIcon';
import { CompassIcon } from './components/CompassIcon';
import { NavigationArrowIcon } from './components/NavigationArrowIcon';
import { MapIcon } from './components/MapIcon';
import { RouteIcon } from './components/RouteIcon';

// Gallery Animation Icons (NEW)
import { Icon3DHoverEffect } from './components/Icon3DHoverEffect';
import { PlayPauseMorphIcon } from './components/PlayPauseMorphIcon';
import { SearchCloseMorphIcon } from './components/SearchCloseMorphIcon';
import { ParticleSuccessIcon } from './components/ParticleSuccessIcon';
import { CircularRevealIcon } from './components/CircularRevealIcon';

import { createFPSCounter } from './utils/performance';
import './App.css';

function App() {
  const [showFPS, setShowFPS] = useState(false);
  const [fpsCounter, setFpsCounter] = useState<ReturnType<typeof createFPSCounter> | null>(null);

  const toggleFPS = () => {
    if (showFPS && fpsCounter) {
      fpsCounter.remove();
      setFpsCounter(null);
    } else {
      const counter = createFPSCounter();
      counter.start();
      setFpsCounter(counter);
    }
    setShowFPS(!showFPS);
  };

  return (
    <div className="app">
      {/* Header with controls */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <h1>🎨 RA Studio</h1>
            <p className="tagline">Animated SVG Icons Library</p>
          </div>
          
          <div className="controls">
            <button onClick={toggleFPS} className={`fps-toggle ${showFPS ? 'active' : ''}`}>
              {showFPS ? '📊 Hide FPS' : '📊 Show FPS'}
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="app-main">
        {/* Category A Showcase */}
        <section className="section">
          <CategoryAShowcase />
        </section>

        {/* Gallery Animations Showcase */}
        <section className="section gallery-preview">
          <div className="section-header">
            <h2>🎨 Gallery Animations - Advanced Effects</h2>
            <p className="section-desc">Single, Dual & Triple Animation Combos</p>
          </div>

          <div className="icons-preview-grid">
            <div className="preview-card">
              <div className="animation-badge single">Single</div>
              <Icon3DHoverEffect size={80} />
              <h4>3D Dimm Illumination</h4>
              <small>3D light path trace</small>
            </div>

            <div className="preview-card">
              <div className="animation-badge dual">Dual</div>
              <PlayPauseMorphIcon size={80} />
              <h4>Play/Pause</h4>
              <small>Path Morph + State</small>
            </div>

            <div className="preview-card">
              <div className="animation-badge dual">Dual</div>
              <SearchCloseMorphIcon size={80} />
              <h4>Search/Close</h4>
              <small>Path Morph + Fade</small>
            </div>

            <div className="preview-card">
              <div className="animation-badge triple">Triple</div>
              <ParticleSuccessIcon size={80} />
              <h4>Particle Success</h4>
              <small>Draw + Burst + Scale</small>
            </div>

            <div className="preview-card">
              <div className="animation-badge dual">Dual</div>
              <CircularRevealIcon size={80} />
              <h4>Circular Reveal</h4>
              <small>Clip + Scale</small>
            </div>
          </div>
        </section>

        {/* SaaS Icons Preview */}
        <section className="section saas-preview">
          <div className="section-header">
            <h2>💼 SaaS Icon Library</h2>
            <p className="section-desc">Dashboard, Analytics, and Data Operations</p>
          </div>

          <div className="icons-preview-grid">
            <div className="preview-card">
              <DashboardIcon size={80} />
              <h4>Dashboard</h4>
            </div>

            <div className="preview-card">
              <AnalyticsIcon size={80} />
              <h4>Analytics</h4>
            </div>

            <div className="preview-card">
              <ChartBarIcon size={80} />
              <h4>Bar Chart</h4>
            </div>

            <div className="preview-card">
              <ChartLineIcon size={80} />
              <h4>Line Chart</h4>
            </div>

            <div className="preview-card">
              <ChartPieIcon size={80} />
              <h4>Pie Chart</h4>
            </div>

            <div className="preview-card">
              <GrowthArrowIcon size={80} />
              <h4>Growth Trend</h4>
            </div>

            <div className="preview-card">
              <UserIcon size={80} />
              <h4>User Profile</h4>
            </div>

            <div className="preview-card">
              <UserGroupIcon size={80} />
              <h4>User Group</h4>
            </div>

            <div className="preview-card">
              <UserAddIcon size={80} />
              <h4>Add User</h4>
            </div>

            <div className="preview-card">
              <UserPermissionsIcon size={80} />
              <h4>Permissions</h4>
            </div>

            <div className="preview-card">
              <DatabaseIcon size={80} />
              <h4>Database</h4>
            </div>

            <div className="preview-card">
              <CloudSyncIcon size={80} />
              <h4>Cloud Sync</h4>
            </div>

            <div className="preview-card">
              <ExportDataIcon size={80} />
              <h4>Export Data</h4>
            </div>

            <div className="preview-card">
              <ImportDataIcon size={80} />
              <h4>Import Data</h4>
            </div>

            <div className="preview-card">
              <ReportsIcon size={80} />
              <h4>Reports</h4>
            </div>

            <div className="preview-card">
              <SettingsIcon size={80} />
              <h4>Settings</h4>
            </div>
          </div>
        </section>

        {/* E-commerce Icons (NEW) */}
        <section className="section ecommerce-preview">
          <div className="section-header">
            <h2>🛒 E-commerce Icons</h2>
            <p className="section-desc">Shopping, Payments & Delivery</p>
          </div>

          <div className="icons-preview-grid">
            <div className="preview-card">
              <ShoppingCartIcon size={80} />
              <h4>Shopping Cart</h4>
              <small>Click to add items!</small>
            </div>

            <div className="preview-card">
              <CreditCardIcon size={80} />
              <h4>Credit Card</h4>
              <small>Swipe animation</small>
            </div>

            <div className="preview-card">
              <DeliveryTruckIcon size={80} />
              <h4>Delivery</h4>
              <small>Moving truck</small>
            </div>

            <div className="preview-card">
              <WishlistHeartIcon size={80} />
              <h4>Wishlist</h4>
              <small>Add/remove</small>
            </div>

            <div className="preview-card">
              <TagIcon size={80} />
              <h4>Price Tag</h4>
              <small>Bounce effect</small>
            </div>
          </div>
        </section>

        {/* Communication Icons (NEW) */}
        <section className="section communication-preview">
          <div className="section-header">
            <h2>💬 Communication Icons</h2>
            <p className="section-desc">Messaging & Connectivity</p>
          </div>

          <div className="icons-preview-grid">
            <div className="preview-card">
              <EmailIcon size={80} />
              <h4>Email</h4>
              <small>Send animation</small>
            </div>

            <div className="preview-card">
              <ChatBubbleIcon size={80} />
              <h4>Chat</h4>
              <small>Typing dots</small>
            </div>

            <div className="preview-card">
              <PhoneIcon size={80} />
              <h4>Phone</h4>
              <small>Ringing effect</small>
            </div>

            <div className="preview-card">
              <VideoCallIcon size={80} />
              <h4>Video Call</h4>
              <small>Recording indicator</small>
            </div>

            <div className="preview-card">
              <MicrophoneIcon size={80} />
              <h4>Microphone</h4>
              <small>Mute toggle</small>
            </div>
          </div>
        </section>

        {/* Media Controls Icons (NEW) */}
        <section className="section media-preview">
          <div className="section-header">
            <h2>🎬 Media Controls</h2>
            <p className="section-desc">Audio & Video Player Controls</p>
          </div>

          <div className="icons-preview-grid">
            <div className="preview-card">
              <VolumeIcon size={80} />
              <h4>Volume</h4>
              <small>4 levels (click)</small>
            </div>

            <div className="preview-card">
              <CameraIcon size={80} />
              <h4>Camera</h4>
              <small>Shutter + flash</small>
            </div>

            <div className="preview-card">
              <StopIcon size={80} />
              <h4>Stop</h4>
              <small>Pulse effect</small>
            </div>

            <div className="preview-card">
              <SkipIcon size={80} />
              <h4>Skip</h4>
              <small>Forward motion</small>
            </div>

            <div className="preview-card">
              <FullscreenIcon size={80} />
              <h4>Fullscreen</h4>
              <small>Expand/collapse</small>
            </div>
          </div>
        </section>

        {/* Navigation Icons (NEW) */}
        <section className="section navigation-preview">
          <div className="section-header">
            <h2>🗺️ Navigation Icons</h2>
            <p className="section-desc">Maps & Directions</p>
          </div>

          <div className="icons-preview-grid">
            <div className="preview-card">
              <LocationPinIcon size={80} />
              <h4>Location Pin</h4>
              <small>Drop & bounce</small>
            </div>

            <div className="preview-card">
              <CompassIcon size={80} />
              <h4>Compass</h4>
              <small>Rotating needle</small>
            </div>

            <div className="preview-card">
              <NavigationArrowIcon size={80} direction="right" />
              <h4>Nav Arrow</h4>
              <small>Directional pulse</small>
            </div>

            <div className="preview-card">
              <MapIcon size={80} />
              <h4>Map</h4>
              <small>Unfold animation</small>
            </div>

            <div className="preview-card">
              <RouteIcon size={80} />
              <h4>Route</h4>
              <small>Path drawing</small>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">51</div>
              <div className="stat-label">Icons Created</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">60fps</div>
              <div className="stat-label">Performance</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">&lt;5KB</div>
              <div className="stat-label">Avg Size</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Mobile Ready</div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Built with ❤️ by RA Studio | Powered by React + GSAP + TypeScript</p>
        <p className="footer-links">
          <a href="#docs">Documentation</a> • 
          <a href="#github">GitHub</a> • 
          <a href="#npm">NPM</a>
        </p>
      </footer>
    </div>
  );
}

export default App;
