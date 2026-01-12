import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  Share2, 
  Calendar,
  MapPin,
  Users,
  Heart
} from "lucide-react";

interface Photo {
  id: string;
  src: string;
  alt: string;
  date?: string;
  location?: string;
  description?: string;
}

interface PhotoGalleryProps {
  isOpen: boolean;
  onClose: () => void;
  category: 'tours' | 'movies' | 'fun' | '';
  categoryTitle: string;
}

const PhotoGallery = ({ isOpen, onClose, category, categoryTitle }: PhotoGalleryProps) => {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  // Photo collections for different categories
  const photoCollections = {
    tours: [
      {
        id: "tour1",
        src: "/images/team-photos/tours/WhatsApp Image 2025-07-24 at 12.53.35.jpeg",
        alt: "Team Tour Adventure 1",
        date: "March 2024",
        location: "Team Outing",
        description: "Amazing moments from our team tour adventure"
      },
      {
        id: "tour2",
        src: "/images/team-photos/tours/WhatsApp Image 2025-07-24 at 12.53.36.jpeg",
        alt: "Team Tour Adventure 2",
        date: "March 2024",
        location: "Team Outing",
        description: "Creating unforgettable memories together"
      },
      {
        id: "tour3",
        src: "/images/team-photos/tours/WhatsApp Image 2025-07-24 at 12.53.36 (2).jpeg",
        alt: "Team Tour Adventure 3",
        date: "March 2024",
        location: "Team Outing",
        description: "Exploring new places with the amazing team"
      },
      {
        id: "tour4",
        src: "/images/team-photos/tours/WhatsApp Image 2025-07-24 at 12.53.36 (2).jpeg",
        alt: "Team Tour Adventure 4",
        date: "March 2024",
        location: "Team Outing",
        description: "Fun and adventure with colleagues"
      },
      {
        id: "tour5",
        src: "/images/team-photos/tours/WhatsApp Image 2025-07-24 at 12.53.36 (3).jpeg",
        alt: "Team Tour Adventure 5",
        date: "March 2024",
        location: "Team Outing",
        description: "Beautiful scenic moments captured"
      },
      {
        id: "tour6",
        src: "/images/team-photos/tours/WhatsApp Image 2025-07-24 at 12.53.37.jpeg",
        alt: "Team Tour Adventure 6",
        date: "March 2024",
        location: "Team Outing",
        description: "Group photos and celebrations"
      },
      {
        id: "tour7",
        src: "/images/team-photos/tours/WhatsApp Image 2025-07-24 at 12.53.37 (1).jpeg",
        alt: "Team Tour Adventure 7",
        date: "March 2024",
        location: "Team Outing",
        description: "Adventure and exploration together"
      },
      {
        id: "tour8",
        src: "/images/team-photos/tours/WhatsApp Image 2025-07-24 at 12.53.37 (2).jpeg",
        alt: "Team Tour Adventure 8",
        date: "March 2024",
        location: "Team Outing",
        description: "Making memories that last a lifetime"
      },
      {
        id: "tour9",
        src: "/images/team-photos/tours/WhatsApp Image 2025-07-24 at 12.53.48.jpeg",
        alt: "Team Tour Adventure 9",
        date: "March 2024",
        location: "Team Outing",
        description: "Team bonding and fun activities"
      },
      {
        id: "tour10",
        src: "/images/team-photos/tours/WhatsApp Image 2025-07-24 at 12.53.48 (1).jpeg",
        alt: "Team Tour Adventure 10",
        date: "March 2024",
        location: "Team Outing",
        description: "Capturing the spirit of teamwork and friendship"
      }
    ],
    movies: [
      {
        id: "movie1",
        src: "/images/team-photos/movies/WhatsApp Image 2025-07-24 at 12.53.35.jpeg",
        alt: "Movie Night & Entertainment 1",
        date: "February 2024",
        location: "Godsy Office",
        description: "Team enjoying movie night together"
      },
      {
        id: "movie2",
        src: "/images/team-photos/movies/WhatsApp Image 2025-07-24 at 12.53.36.jpeg",
        alt: "Movie Night & Entertainment 2",
        date: "February 2024",
        location: "Godsy Office",
        description: "Fun entertainment moments with the team"
      },
      {
        id: "movie3",
        src: "/images/team-photos/movies/WhatsApp Image 2025-07-24 at 12.53.36 (3).jpeg",
        alt: "Movie Night & Entertainment 3",
        date: "February 2024",
        location: "Godsy Office",
        description: "Relaxing and watching movies together"
      },
      {
        id: "movie4",
        src: "/images/team-photos/movies/WhatsApp Image 2025-07-24 at 12.53.36 (2).jpeg",
        alt: "Movie Night & Entertainment 4",
        date: "February 2024",
        location: "Godsy Office",
        description: "Entertainment and bonding sessions"
      },
      {
        id: "movie5",
        src: "/images/team-photos/movies/WhatsApp Image 2025-07-24 at 12.53.36 (3).jpeg",
        alt: "Movie Night & Entertainment 5",
        date: "February 2024",
        location: "Godsy Office",
        description: "Team movie marathon and discussions"
      },
      {
        id: "movie6",
        src: "/images/team-photos/movies/WhatsApp Image 2025-07-24 at 12.53.37.jpeg",
        alt: "Movie Night & Entertainment 6",
        date: "February 2024",
        location: "Godsy Office",
        description: "Entertainment activities and team fun"
      },
      {
        id: "movie7",
        src: "/images/team-photos/movies/WhatsApp Image 2025-07-24 at 12.53.37 (1).jpeg",
        alt: "Movie Night & Entertainment 7",
        date: "February 2024",
        location: "Godsy Office",
        description: "Cozy movie watching sessions"
      },
      {
        id: "movie8",
        src: "/images/team-photos/movies/WhatsApp Image 2025-07-24 at 12.53.37 (2).jpeg",
        alt: "Movie Night & Entertainment 8",
        date: "February 2024",
        location: "Godsy Office",
        description: "Team entertainment and leisure time"
      },
      {
        id: "movie9",
        src: "/images/team-photos/movies/WhatsApp Image 2025-07-24 at 12.53.48.jpeg",
        alt: "Movie Night & Entertainment 9",
        date: "February 2024",
        location: "Godsy Office",
        description: "Movie nights creating lasting memories"
      },
      {
        id: "movie10",
        src: "/images/team-photos/movies/WhatsApp Image 2025-07-24 at 12.53.48 (1).jpeg",
        alt: "Movie Night & Entertainment 10",
        date: "February 2024",
        location: "Godsy Office",
        description: "Entertainment sessions with colleagues"
      }
    ],
    fun: [
      {
        id: "fun1",
        src: "/images/team-photos/fun/WhatsApp Image 2025-07-24 at 12.53.35.jpeg",
        alt: "Fun Activities & Celebrations 1",
        date: "January 2024",
        location: "Godsy Office",
        description: "Team celebrating and having fun together"
      },
      {
        id: "fun2",
        src: "/images/team-photos/fun/WhatsApp Image 2025-07-24 at 12.53.36.jpeg",
        alt: "Fun Activities & Celebrations 2",
        date: "January 2024",
        location: "Godsy Office",
        description: "Joyful moments and team celebrations"
      },
      {
        id: "fun3",
        src: "/images/team-photos/fun/WhatsApp Image 2025-07-24 at 12.53.36 (3).jpeg",
        alt: "Fun Activities & Celebrations 3",
        date: "January 2024",
        location: "Godsy Office",
        description: "Team bonding through fun activities"
      },
      {
        id: "fun4",
        src: "/images/team-photos/fun/WhatsApp Image 2025-07-24 at 12.53.36 (2).jpeg",
        alt: "Fun Activities & Celebrations 4",
        date: "January 2024",
        location: "Godsy Office",
        description: "Celebrating achievements and milestones"
      },
      {
        id: "fun5",
        src: "/images/team-photos/fun/WhatsApp Image 2025-07-24 at 12.53.36 (3).jpeg",
        alt: "Fun Activities & Celebrations 5",
        date: "January 2024",
        location: "Godsy Office",
        description: "Team games and recreational activities"
      },
      {
        id: "fun6",
        src: "/images/team-photos/fun/WhatsApp Image 2025-07-24 at 12.53.37.jpeg",
        alt: "Fun Activities & Celebrations 6",
        date: "January 2024",
        location: "Godsy Office",
        description: "Festival celebrations and team spirit"
      },
      {
        id: "fun7",
        src: "/images/team-photos/fun/WhatsApp Image 2025-07-24 at 12.53.37 (1).jpeg",
        alt: "Fun Activities & Celebrations 7",
        date: "January 2024",
        location: "Godsy Office",
        description: "Birthday parties and special occasions"
      },
      {
        id: "fun8",
        src: "/images/team-photos/fun/WhatsApp Image 2025-07-24 at 12.53.37 (2).jpeg",
        alt: "Fun Activities & Celebrations 8",
        date: "January 2024",
        location: "Godsy Office",
        description: "Team competitions and award ceremonies"
      },
      {
        id: "fun9",
        src: "/images/team-photos/fun/WhatsApp Image 2025-07-24 at 12.53.48.jpeg",
        alt: "Fun Activities & Celebrations 9",
        date: "January 2024",
        location: "Godsy Office",
        description: "Creating unforgettable fun memories"
      },
      {
        id: "fun10",
        src: "/images/team-photos/fun/WhatsApp Image 2025-07-24 at 12.53.48 (1).jpeg",
        alt: "Fun Activities & Celebrations 10",
        date: "January 2024",
        location: "Godsy Office",
        description: "Team fun activities and group celebrations"
      }
    ]
  };

  const currentPhotos = photoCollections[category] || [];

  const openPhotoModal = (photo: Photo, index: number) => {
    setSelectedPhoto(photo);
    setCurrentPhotoIndex(index);
  };

  const closePhotoModal = () => {
    setSelectedPhoto(null);
  };

  const navigatePhoto = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      const newIndex = currentPhotoIndex > 0 ? currentPhotoIndex - 1 : currentPhotos.length - 1;
      setCurrentPhotoIndex(newIndex);
      setSelectedPhoto(currentPhotos[newIndex]);
    } else {
      const newIndex = currentPhotoIndex < currentPhotos.length - 1 ? currentPhotoIndex + 1 : 0;
      setCurrentPhotoIndex(newIndex);
      setSelectedPhoto(currentPhotos[newIndex]);
    }
  };

  const handleDownload = (photo: Photo) => {
    // In a real app, you would implement photo download functionality
    console.log('Downloading photo:', photo.id);
  };

  const handleShare = (photo: Photo) => {
    // In a real app, you would implement photo sharing functionality
    if (navigator.share) {
      navigator.share({
        title: photo.alt,
        text: photo.description,
        url: photo.src
      });
    } else {
      console.log('Sharing photo:', photo.id);
    }
  };

  return (
    <>
      {/* Main Gallery Dialog */}
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-gradient-card glass-strong border-primary/20">
          <DialogHeader className="pb-6">
            <DialogTitle className="text-2xl md:text-3xl font-bold text-gradient-gold flex items-center">
              <Heart className="w-6 h-6 mr-3 text-red-500" />
              {categoryTitle} Gallery
            </DialogTitle>
            <p className="text-muted-foreground">
              Memories from our amazing {categoryTitle.toLowerCase()} experiences
            </p>
          </DialogHeader>
          
          {currentPhotos.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {currentPhotos.map((photo, index) => (
                <div
                  key={photo.id}
                  className="relative group cursor-pointer overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 hover:from-primary/20 hover:to-primary/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  onClick={() => openPhotoModal(photo, index)}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        // Fallback to placeholder if image doesn't exist
                        (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300&h=300&fit=crop&crop=center`;
                      }}
                    />
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-white text-sm font-medium truncate">
                        {photo.alt}
                      </p>
                      {photo.date && (
                        <p className="text-white/80 text-xs">
                          {photo.date}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📸</div>
              <h3 className="text-xl font-semibold mb-2">Photos Coming Soon!</h3>
              <p className="text-muted-foreground">
                We're currently uploading photos from our {categoryTitle.toLowerCase()}. Check back soon!
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Photo Detail Modal */}
      {selectedPhoto && (
        <Dialog open={!!selectedPhoto} onOpenChange={closePhotoModal}>
          <DialogContent className="max-w-6xl max-h-[95vh] p-0 bg-black/95 border-0">
            <div className="relative w-full h-full">
              {/* Close Button */}
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4 z-50 text-white hover:bg-white/20"
                onClick={closePhotoModal}
              >
                <X className="w-5 h-5" />
              </Button>

              {/* Navigation Buttons */}
              <Button
                variant="ghost"
                size="sm"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-50 text-white hover:bg-white/20"
                onClick={() => navigatePhoto('prev')}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-50 text-white hover:bg-white/20"
                onClick={() => navigatePhoto('next')}
              >
                <ChevronRight className="w-6 h-6" />
              </Button>

              {/* Main Image */}
              <div className="w-full h-[70vh] flex items-center justify-center">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&crop=center`;
                  }}
                />
              </div>

              {/* Photo Details */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{selectedPhoto.alt}</h3>
                    {selectedPhoto.description && (
                      <p className="text-white/80 mb-3">{selectedPhoto.description}</p>
                    )}
                    <div className="flex flex-wrap gap-4 text-sm">
                      {selectedPhoto.date && (
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {selectedPhoto.date}
                        </div>
                      )}
                      {selectedPhoto.location && (
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          {selectedPhoto.location}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20"
                      onClick={() => handleDownload(selectedPhoto)}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white hover:bg-white/20"
                      onClick={() => handleShare(selectedPhoto)}
                    >
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-white/20 text-white">
                    {currentPhotoIndex + 1} of {currentPhotos.length}
                  </Badge>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default PhotoGallery; 