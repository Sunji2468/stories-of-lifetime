import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";
import { CheckIcon, ImageIcon, MapPinIcon, CalendarIcon, FileTextIcon, UploadIcon, XIcon, MicIcon, VideoIcon } from "lucide-react";
import React, { useRef, useState } from "react";
import { VoiceRecorder } from "@/components/voice/VoiceRecorder";
import { VideoUploader } from "@/components/video/VideoUploader";

function NewCardDialog({ isOpen, onClose, formData, setFormData, images, onSubmit }) {
  const isFormValid = formData.title && formData.date;
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadPreview, setUploadPreview] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      onSubmit();
      setUploadPreview(null);
    }
  };

  const handleFileSelect = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    
    // Limit to 5MB
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      setUploadPreview(dataUrl);
      setFormData({ ...formData, image: dataUrl });
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const clearUpload = () => {
    setUploadPreview(null);
    setFormData({ ...formData, image: images[0] });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleClose = (open) => {
    if (!open) {
      setUploadPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
    onClose(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Add a New Memory</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Fill in the details to save a new milestone.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Image Selection */}
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-muted-foreground">
              <ImageIcon className="h-4 w-4" />
              Cover image
            </Label>

            {/* Upload area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-all ${
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50"
              }`}
            >
              {uploadPreview ? (
                <div className="relative">
                  <img
                    src={uploadPreview}
                    alt="Upload preview"
                    className="w-full h-32 object-cover rounded-md"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      clearUpload();
                    }}
                    className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 hover:bg-destructive/90 transition-colors"
                  >
                    <XIcon className="h-3 w-3" />
                  </button>
                  <div className="mt-2 text-xs text-muted-foreground">
                    Click or drag to replace
                  </div>
                </div>
              ) : (
                <div className="py-2">
                  <UploadIcon className="h-8 w-8 mx-auto text-muted-foreground/50 mb-2" />
                  <p className="text-sm font-medium text-muted-foreground">
                    Upload your own image
                  </p>
                  <p className="text-xs text-muted-foreground/70 mt-1">
                    Drag & drop or click to browse (max 5MB)
                  </p>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileSelect(e.target.files[0])}
              />
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground">or choose a preset</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Preset images */}
            <div className="grid grid-cols-4 gap-3">
              {images.map((src, index) => (
                <button
                  type="button"
                  onClick={() => {
                    setUploadPreview(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                    setFormData({ ...formData, image: src });
                  }}
                  key={index}
                  className={`relative aspect-square rounded-lg overflow-hidden ring-2 ring-offset-2 ring-offset-background transition-all ${
                    formData.image === src && !uploadPreview
                      ? "ring-primary" 
                      : "ring-transparent hover:ring-muted"
                  }`}
                >
                  <img
                    src={src}
                    alt={`Option ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {formData.image === src && !uploadPreview && (
                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <CheckIcon className="h-4 w-4 text-primary-foreground" />
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="flex items-center gap-2">
              <FileTextIcon className="h-4 w-4 text-muted-foreground" />
              Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              type="text"
              placeholder="What's the story about?"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date" className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-muted-foreground" />
              Date <span className="text-destructive">*</span>
            </Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location" className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-muted-foreground" />
              Location
            </Label>
            <Input
              id="location"
              type="text"
              placeholder="Where did this happen?"
              value={formData.location || ""}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          {/* Voice Recording */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-muted-foreground">
              <MicIcon className="h-4 w-4" />
              Voice note
            </Label>
            <VoiceRecorder
              audioClip={formData.audioClip}
              onAudioChange={(audio) => setFormData({ ...formData, audioClip: audio })}
            />
          </div>

          {/* Video */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-muted-foreground">
              <VideoIcon className="h-4 w-4" />
              Video clip
            </Label>
            <VideoUploader
              videoClip={formData.videoClip}
              onVideoChange={(video) => setFormData({ ...formData, videoClip: video })}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Tell the story of this memory..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
            />
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={!isFormValid}>
              Save Memory
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default NewCardDialog;
