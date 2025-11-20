/**
 * Gallery Animations Showcase - Step 4
 * Advanced animations inspired by reference galleries
 */

import { PlayPauseMorphIcon } from '@components/PlayPauseMorphIcon';
import { SearchCloseMorphIcon } from '@components/SearchCloseMorphIcon';
import { ParticleSuccessIcon } from '@components/ParticleSuccessIcon';
import { Icon3DHoverEffect } from '@components/Icon3DHoverEffect';
import { CircularRevealIcon } from '@components/CircularRevealIcon';
import '../styles/showcase.css';

export function GalleryShowcase() {
  return (
    <div className="showcase-container">
      <header className="showcase-header">
        <h1>Gallery Animations</h1>
        <p className="subtitle">Advanced Effects from Reference Projects</p>
        <div className="performance-badge">
          <span className="badge">🎨 Morphing</span>
          <span className="badge">✨ Particles</span>
          <span className="badge">🎲 3D Effects</span>
        </div>
      </header>

      <div className="icons-grid">
        {/* Animocons-inspired */}
        <div className="icon-card">
          <div className="icon-display">
            <PlayPauseMorphIcon size={64} />
          </div>
          <h3>Play/Pause Morph</h3>
          <p className="icon-desc">Smooth shape morphing</p>
          <span className="duration-tag">400ms</span>
          <span className="source-tag">Animocons</span>
        </div>

        <div className="icon-card">
          <div className="icon-display">
            <SearchCloseMorphIcon size={64} />
          </div>
          <h3>Search/Close Morph</h3>
          <p className="icon-desc">Magnifying glass to X</p>
          <span className="duration-tag">500ms</span>
          <span className="source-tag">Animocons</span>
        </div>

        {/* ParticleEffects-inspired */}
        <div className="icon-card">
          <div className="icon-display">
            <ParticleSuccessIcon size={64} />
          </div>
          <h3>Particle Success</h3>
          <p className="icon-desc">Checkmark with confetti burst</p>
          <span className="duration-tag">1200ms</span>
          <span className="source-tag">Particle Effects</span>
        </div>

        {/* 3DCarousel-inspired */}
        <div className="icon-card">
          <div className="icon-display">
            <Icon3DHoverEffect size={64} />
          </div>
          <h3>3D Hover Effect</h3>
          <p className="icon-desc">Perspective rotation (hover me!)</p>
          <span className="duration-tag">300ms</span>
          <span className="source-tag">3D Carousel</span>
        </div>

        {/* HoverEffectIdeas-inspired */}
        <div className="icon-card">
          <div className="icon-display">
            <CircularRevealIcon size={64} />
          </div>
          <h3>Circular Reveal</h3>
          <p className="icon-desc">Clip-path animation</p>
          <span className="duration-tag">600ms</span>
          <span className="source-tag">Hover Effects</span>
        </div>
      </div>

      <footer className="showcase-footer">
        <p>✅ 5 Gallery Animations Implemented</p>
        <p className="tip">💡 Inspired by reference projects in workspace</p>
      </footer>
    </div>
  );
}
