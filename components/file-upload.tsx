"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface FileUploadProps {
  onUpload: (url: string) => void
}

export function FileUpload({ onUpload }: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    
    try {
      // For demo purposes, create a mock URL
      // In production, upload to Cloudinary
      const mockUrl = `https://example.com/files/${file.name}`
      onUpload(mockUrl)
    } catch (error) {
      alert("Upload failed")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-2">
      <Input
        type="file"
        onChange={handleFileChange}
        disabled={isUploading}
        accept=".pdf,.doc,.docx,.jpg,.png"
      />
      {isUploading && <p className="text-sm text-muted-foreground">Uploading...</p>}
    </div>
  )
}