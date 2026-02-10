// src/utils/cloudinary.ts
import { Cloudinary } from '@cloudinary/url-gen';

// Configure Cloudinary
const cloudinaryConfig = {
  cloud_name: 'drxsd9zmm',
  api_key: '725931468312329',
  // IMPORTANT: Never expose api_secret in frontend code
  // We'll handle uploads via a signed upload or use unsigned upload with preset
};

// For unsigned uploads (recommended for frontend)
// You need to create an upload preset in Cloudinary dashboard first
const UPLOAD_PRESET = 'blog_uploads'; // Create this in Cloudinary dashboard

// Initialize Cloudinary for URL generation
export const cld = new Cloudinary({
  cloud: {
    cloudName: cloudinaryConfig.cloud_name,
  },
  url: {
    secure: true,
  },
});

// Function to upload image to Cloudinary
export const uploadToCloudinary = async (file: File): Promise<{ url: string; public_id: string }> => {
  try {
    // Create form data
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', UPLOAD_PRESET);
    formData.append('cloud_name', cloudinaryConfig.cloud_name);

    // Upload to Cloudinary
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloud_name}/image/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload image to Cloudinary');
    }

    const data = await response.json();
    
    return {
      url: data.secure_url,
      public_id: data.public_id,
    };
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
};

// Function to delete image from Cloudinary
export const deleteFromCloudinary = async (publicId: string): Promise<void> => {
  try {
    // Note: This requires backend implementation since we need the api_secret
    // Or use Cloudinary's client-side SDK with proper authentication
    console.warn('Delete functionality should be implemented on the backend');
  } catch (error) {
    console.error('Cloudinary delete error:', error);
  }
};

// Helper function to get optimized image URL
export const getOptimizedImageUrl = (publicId: string, options = {}): string => {
  const defaultOptions = {
    width: 800,
    height: 400,
    crop: 'fill',
    quality: 'auto',
    fetch_format: 'auto',
  };

  const url = cld.image(publicId);
  
  Object.entries({ ...defaultOptions, ...options }).forEach(([key, value]) => {
    url.addTransformation(`${key}_${value}`);
  });

  return url.toURL();
};