import { useState } from 'react'
import PhotoGrid from './components/PhotoGrid'
import PhotoModal from './components/PhotoModal'
import './App.css'

function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (photo) => {
    setSelectedPhoto(photo)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedPhoto(null)
  }

  const goToNext = () => {
    if (selectedPhoto) {
      const currentIndex = photos.findIndex(p => p.id === selectedPhoto.id)
      const nextIndex = (currentIndex + 1) % photos.length
      setSelectedPhoto(photos[nextIndex])
    }
  }

  const goToPrevious = () => {
    if (selectedPhoto) {
      const currentIndex = photos.findIndex(p => p.id === selectedPhoto.id)
      const previousIndex = currentIndex === 0 ? photos.length - 1 : currentIndex - 1
      setSelectedPhoto(photos[previousIndex])
    }
  }

  // Sample photo data with beautiful placeholder images
  const photos = [
    { id: 1, src: 'https://picsum.photos/800/600?random=1', alt: 'Mountain Landscape', title: 'Mountain Landscape' },
    { id: 2, src: 'https://picsum.photos/800/600?random=2', alt: 'Ocean Waves', title: 'Ocean Waves' },
    { id: 3, src: 'https://picsum.photos/800/600?random=3', alt: 'Forest Path', title: 'Forest Path' },
    { id: 4, src: 'https://picsum.photos/800/600?random=4', alt: 'City Skyline', title: 'City Skyline' },
    { id: 5, src: 'https://picsum.photos/800/600?random=5', alt: 'Desert Sunset', title: 'Desert Sunset' },
    { id: 6, src: 'https://picsum.photos/800/600?random=6', alt: 'Flower Garden', title: 'Flower Garden' },
    { id: 7, src: 'https://picsum.photos/800/600?random=7', alt: 'Waterfall', title: 'Waterfall' },
    { id: 8, src: 'https://picsum.photos/800/600?random=8', alt: 'Snowy Mountains', title: 'Snowy Mountains' },
    { id: 9, src: 'https://picsum.photos/800/600?random=9', alt: 'Tropical Beach', title: 'Tropical Beach' },
    { id: 10, src: 'https://picsum.photos/800/600?random=10', alt: 'Autumn Trees', title: 'Autumn Trees' },
    { id: 11, src: 'https://picsum.photos/800/600?random=11', alt: 'Lakeside View', title: 'Lakeside View' },
    { id: 12, src: 'https://picsum.photos/800/600?random=12', alt: 'Rocky Coast', title: 'Rocky Coast' },
    { id: 13, src: 'https://picsum.photos/800/600?random=13', alt: 'Meadow Flowers', title: 'Meadow Flowers' },
    { id: 14, src: 'https://picsum.photos/800/600?random=14', alt: 'Alpine Lake', title: 'Alpine Lake' },
    { id: 15, src: 'https://picsum.photos/800/600?random=15', alt: 'Canyon View', title: 'Canyon View' },
    { id: 16, src: 'https://picsum.photos/800/600?random=16', alt: 'Cherry Blossoms', title: 'Cherry Blossoms' },
    { id: 17, src: 'https://picsum.photos/800/600?random=17', alt: 'Northern Lights', title: 'Northern Lights' },
    { id: 18, src: 'https://picsum.photos/800/600?random=18', alt: 'Sunset Over Hills', title: 'Sunset Over Hills' },
    { id: 19, src: 'https://picsum.photos/800/600?random=19', alt: 'Wildlife Scene', title: 'Wildlife Scene' },
    { id: 20, src: 'https://picsum.photos/800/600?random=20', alt: 'Starry Night', title: 'Starry Night' }
  ]

  return (
    <div className="App">
      <header className="app-header">
        <h1>📸 Photo Gallery</h1>
        <p>Click on any image to view in full screen</p>
      </header>
      
      <PhotoGrid photos={photos} onPhotoClick={openModal} />
      
      {isModalOpen && (
        <PhotoModal
          photo={selectedPhoto}
          onClose={closeModal}
          onNext={goToNext}
          onPrevious={goToPrevious}
          hasNext={true}
          hasPrevious={true}
        />
      )}
    </div>
  )
}

export default App
