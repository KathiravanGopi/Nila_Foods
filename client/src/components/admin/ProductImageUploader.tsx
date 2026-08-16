import { useState, useRef, ChangeEvent } from 'react';

interface ProductImageUploaderProps {
  images: string[];
  onImagesChange: (images: string[]) => void;
  maxImages?: number;
}

const ProductImageUploader = ({
  images,
  onImagesChange,
  maxImages = 5,
}: ProductImageUploaderProps) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (images.length + files.length > maxImages) {
      setError(`Maximum ${maxImages} images allowed`);
      return;
    }

    setError('');
    setUploading(true);

    try {
      // Convert images to base64 data URLs (free, stored in database)
      const base64Promises = Array.from(files).map(file => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      });

      const base64Images = await Promise.all(base64Promises);
      const newImages = [...images, ...base64Images];
      onImagesChange(newImages);
    } catch (err) {
      setError((err as Error).message || 'Failed to process images');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemove = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onImagesChange(newImages);
  };

  const handleReorder = (fromIndex: number, toIndex: number) => {
    const newImages = [...images];
    const [removed] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, removed);
    onImagesChange(newImages);
  };

  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 550, color: 'rgba(255, 255, 255, 0.9)' }}>
        Product Images
      </label>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
        {images.map((url, index) => (
          <div
            key={index}
            style={{
              position: 'relative',
              width: '120px',
              height: '120px',
              borderRadius: '0.5rem',
              overflow: 'hidden',
              border: index === 0 ? '2px solid #a7ff9b' : '1px solid rgba(255, 255, 255, 0.14)',
            }}
          >
            <img
              src={url}
              alt={`Product ${index + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                background: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                opacity: 0,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '0')}
            >
              {index > 0 && (
                <button
                  type="button"
                  onClick={() => handleReorder(index, 0)}
                  style={{
                    padding: '0.375rem 0.75rem',
                    background: '#a7ff9b',
                    color: '#071008',
                    border: 'none',
                    borderRadius: '0.25rem',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Main
                </button>
              )}
              <button
                type="button"
                onClick={() => handleRemove(index)}
                style={{
                  padding: '0.375rem 0.75rem',
                  background: 'rgba(239, 68, 68, 0.9)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '0.25rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Remove
              </button>
            </div>
            {index === 0 && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '0.25rem',
                  background: '#a7ff9b',
                  color: '#071008',
                  fontSize: '0.625rem',
                  fontWeight: 600,
                  textAlign: 'center',
                  textTransform: 'uppercase',
                }}
              >
                Main Image
              </div>
            )}
          </div>
        ))}
      </div>

      {images.length < maxImages && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            disabled={uploading}
            style={{ display: 'none' }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            style={{
              padding: '0.75rem 1.25rem',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '0.5rem',
              color: '#fff',
              fontWeight: 550,
              fontSize: '0.9375rem',
              cursor: uploading ? 'not-allowed' : 'pointer',
              opacity: uploading ? 0.6 : 1,
            }}
          >
            {uploading ? 'Uploading...' : `+ Add Images (${images.length}/${maxImages})`}
          </button>
        </div>
      )}

      {error && <p className="error-message" style={{ marginTop: '0.5rem' }}>{error}</p>}

      <p style={{ marginTop: '0.5rem', fontSize: '0.8125rem', color: 'rgba(255, 255, 255, 0.5)' }}>
        First image will be the main product image. Max {maxImages} images. Accepted formats: JPG, PNG, WebP
      </p>
    </div>
  );
};

export default ProductImageUploader;
