import './PhotoGrid.css'

const PhotoGrid = ({ photos, onPhotoClick }) => {
  return (
    <div className="photo-grid">
      {photos.map((photo) => (
        <div
          key={photo.id}
          className="photo-item"
          onClick={() => onPhotoClick(photo)}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            className="photo-thumbnail"
            loading="lazy"
          />
          <div className="photo-overlay">
            <h3>{photo.title}</h3>
            <p>Click to view</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PhotoGrid
