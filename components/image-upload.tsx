'use client'

import { useState, useCallback } from 'react'
import { Upload, X } from 'lucide-react'
import Image from 'next/image'
import { uploadCardImage } from '@/lib/actions'

interface ImageUploadProps {
  onImagesAdded: (urls: string[]) => void
  maxImages?: number
}

export function ImageUpload({ onImagesAdded, maxImages = 4 }: ImageUploadProps) {
  const [images, setImages] = useState<Array<{ url: string; uploading: boolean }>>([])
  const [dragActive, setDragActive] = useState(false)

  const handleUpload = useCallback(
    async (file: File) => {
      if (images.length >= maxImages) {
        alert(`Máximo ${maxImages} imágenes permitidas`)
        return
      }

      // Add placeholder
      const placeholder = { url: URL.createObjectURL(file), uploading: true }
      setImages((prev) => [...prev, placeholder])

      // Upload file
      const result = await uploadCardImage(file)

      if ('error' in result) {
        alert(result.error)
        setImages((prev) => prev.filter((img) => img.url !== placeholder.url))
      } else {
        setImages((prev) =>
          prev.map((img) =>
            img.url === placeholder.url ? { url: result.url, uploading: false } : img
          )
        )
        onImagesAdded([...images.map((img) => img.url), result.url])
      }
    },
    [images, maxImages, onImagesAdded]
  )

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type.startsWith('image/')) {
        handleUpload(file)
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleUpload(e.target.files[0])
    }
  }

  const removeImage = (url: string) => {
    setImages((prev) => prev.filter((img) => img.url !== url))
    const newUrls = images.filter((img) => img.url !== url).map((img) => img.url)
    onImagesAdded(newUrls)
  }

  return (
    <div className="space-y-4">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          dragActive
            ? 'border-onepiece-gold bg-yellow-50'
            : 'border-gray-300 bg-gray-50 hover:border-gray-400'
        }`}
      >
        <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
        <p className="text-sm text-gray-600">Arrastra imágenes aquí o haz clic para seleccionar</p>
        <p className="text-xs text-gray-400 mt-1">
          Máximo {maxImages} imágenes | Formatos: JPG, PNG, WebP
        </p>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleChange}
          className="hidden"
          id="file-input"
        />
        <label htmlFor="file-input" className="cursor-pointer">
          <span />
        </label>
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <div key={idx} className="relative group">
              <div className="relative w-full pb-[100%]">
                <Image
                  src={img.url}
                  alt={`Preview ${idx}`}
                  fill
                  className="object-cover rounded-lg"
                  sizes="100px"
                />
                {img.uploading && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                    <div className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5" />
                  </div>
                )}
              </div>
              {!img.uploading && (
                <button
                  onClick={() => removeImage(img.url)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <p className="text-sm text-gray-600">Imágenes subidas: {images.length}/{maxImages}</p>
    </div>
  )
}
