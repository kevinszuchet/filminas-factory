/**
 * InfoPanel Component
 * Shows details about the selected exhibit with enhanced design
 */

import { useExhibitStore } from "@/store";
import { openVideoInNewTab } from "@/adapters/youtube";
import { SECTION_CONFIGS } from "@/config/sections";

export function InfoPanel() {
  const { selectedExhibit, clearSelection } = useExhibitStore();

  if (!selectedExhibit) {
    return null;
  }

  const handleOpenVideo = () => {
    openVideoInNewTab(selectedExhibit.videoId);
  };

  // Get section info
  const sectionConfig = SECTION_CONFIGS.find(
    (s) => s.id === selectedExhibit.section
  );

  return (
    <div className="info-panel">
      {/* Close button */}
      <button className="close-btn" onClick={clearSelection}>
        ×
      </button>

      {/* Section badge */}
      {sectionConfig && (
        <div
          className="section-badge"
          style={{ backgroundColor: sectionConfig.color + "30" }}
        >
          <span style={{ color: sectionConfig.color }}>
            {sectionConfig.label}
          </span>
        </div>
      )}

      {/* Thumbnail with frame effect */}
      <div className="thumbnail-container">
        <img src={selectedExhibit.thumbnailUrl} alt={selectedExhibit.title} />
        <div className="thumbnail-glow" />
      </div>

      {/* Title */}
      <h2>{selectedExhibit.title}</h2>

      {/* Video ID */}
      <div className="video-id">
        <span className="label">ID:</span>
        <code>{selectedExhibit.videoId}</code>
      </div>

      {/* Tags */}
      <div className="tags">
        {selectedExhibit.tags.map((tag) => (
          <span key={tag} className="tag">
            #{tag}
          </span>
        ))}
        {selectedExhibit.year && (
          <span className="tag year">{selectedExhibit.year}</span>
        )}
      </div>

      {/* Action buttons */}
      <div className="actions">
        <button className="play-btn" onClick={handleOpenVideo}>
          <span className="play-icon">▶</span>
          Ver en YouTube
        </button>
      </div>

      {/* Decorative elements */}
      <div className="corner-decoration top-left" />
      <div className="corner-decoration top-right" />
      <div className="corner-decoration bottom-left" />
      <div className="corner-decoration bottom-right" />
    </div>
  );
}
