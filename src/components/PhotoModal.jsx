import { useEffect } from 'react'
import './PhotoModal.css'

const PhotoModal = ({ photo, onClose, onNext, onPrevious, hasNext, hasPrevious }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'Escape':
          onClose()
          break
        case 'ArrowRight':
          if (hasNext) onNext()
          break
        case 'ArrowLeft':
          if (hasPrevious) onPrevious()
          break
        default:
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [onClose, onNext, onPrevious, hasNext, hasPrevious])

  if (!photo) return null

  return (
    <div className="photo-modal-overlay" onClick={onClose}>
      <div className="photo-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          ✕
        </button>
        
        <div className="modal-image-container">
          <img
            src={photo.src}
            alt={photo.alt}
            className="modal-image"
          />
          <div className="image-info">
            <h2>{photo.title}</h2>
            <p>Photo {photo.id} of 20</p>
          </div>
        </div>

        <div className="modal-navigation">
          <button
            className="nav-btn prev-btn"
            onClick={onPrevious}
            disabled={!hasPrevious}
          >
            ‹
          </button>
          <button
            className="nav-btn next-btn"
            onClick={onNext}
            disabled={!hasNext}
          >
            ›
          </button>
        </div>

        <div className="modal-controls">
          <p className="keyboard-hints">
            Use ← → arrow keys to navigate • ESC to close
          </p>
        </div>
      </div>
    </div>
  )
}

export default PhotoModal
