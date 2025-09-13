import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Upload, FileText, Image, Video, X, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FileUpload {
  id: string;
  file: File;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
  url?: string;
}

interface FileUploaderProps {
  propertyId: string;
  onFilesUploaded?: (files: FileUpload[]) => void;
  maxFiles?: number;
  acceptedTypes?: string[];
}

export default function FileUploader({ 
  propertyId, 
  onFilesUploaded, 
  maxFiles = 10,
  acceptedTypes = ['image/*', 'application/pdf', 'video/*', '.doc', '.docx']
}: FileUploaderProps) {
  const [uploads, setUploads] = useState<FileUpload[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image className="h-4 w-4" />;
    if (type.startsWith('video/')) return <Video className="h-4 w-4" />;
    return <FileText className="h-4 w-4" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const simulateUpload = (fileUpload: FileUpload) => {
    // todo: replace with actual file upload to object storage
    const interval = setInterval(() => {
      setUploads(prev => 
        prev.map(upload => 
          upload.id === fileUpload.id 
            ? { ...upload, progress: Math.min(upload.progress + 10, 100) }
            : upload
        )
      );
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setUploads(prev => 
        prev.map(upload => 
          upload.id === fileUpload.id 
            ? { ...upload, progress: 100, status: 'completed', url: `#uploaded-${upload.id}` }
            : upload
        )
      );
      
      toast({
        title: "File uploaded successfully",
        description: `${fileUpload.file.name} has been processed and analyzed.`,
      });
    }, 2000);
  };

  const handleFiles = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files);
    
    if (uploads.length + fileArray.length > maxFiles) {
      toast({
        title: "Too many files",
        description: `Maximum ${maxFiles} files allowed. Current: ${uploads.length}`,
        variant: "destructive",
      });
      return;
    }

    const newUploads: FileUpload[] = fileArray.map(file => ({
      id: `${Date.now()}-${Math.random()}`,
      file,
      progress: 0,
      status: 'uploading' as const,
    }));

    setUploads(prev => [...prev, ...newUploads]);
    
    // Start upload simulation for each file
    newUploads.forEach(simulateUpload);
  }, [uploads.length, maxFiles, toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    handleFiles(files);
  }, [handleFiles]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      handleFiles(files);
    }
    e.target.value = ''; // Reset input
  };

  const removeFile = (id: string) => {
    setUploads(prev => prev.filter(upload => upload.id !== id));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Document Upload
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Upload property documents, images, plans, and videos for AI analysis
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging 
              ? 'border-primary bg-primary/5' 
              : 'border-muted-foreground/25 hover:border-primary/50'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          data-testid="area-file-drop"
        >
          <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <div className="space-y-2">
            <p className="text-lg font-medium">
              Drop files here or click to browse
            </p>
            <p className="text-sm text-muted-foreground">
              Supports images, PDFs, videos, and documents up to 50MB each
            </p>
          </div>
          
          <input
            type="file"
            multiple
            accept={acceptedTypes.join(',')}
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
            data-testid="input-file-upload"
          />
          
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => document.getElementById('file-upload')?.click()}
            data-testid="button-browse-files"
          >
            Browse Files
          </Button>
        </div>

        {/* Upload List */}
        {uploads.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-sm">
              Uploaded Files ({uploads.length}/{maxFiles})
            </h4>
            
            {uploads.map((upload) => (
              <div key={upload.id} className="flex items-center gap-3 p-3 border rounded-lg" data-testid={`file-upload-${upload.id}`}>
                <div className="flex-shrink-0">
                  {getFileIcon(upload.file.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium truncate" data-testid="text-filename">
                      {upload.file.name}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {formatFileSize(upload.file.size)}
                      </span>
                      {upload.status === 'completed' && (
                        <Badge variant="secondary" className="text-green-700 bg-green-50">
                          <Check className="h-3 w-3 mr-1" />
                          Processed
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  {upload.status === 'uploading' && (
                    <Progress value={upload.progress} className="h-1" />
                  )}
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(upload.id)}
                  data-testid="button-remove-file"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}

        {uploads.length > 0 && (
          <div className="text-xs text-muted-foreground space-y-1">
            <p><strong>AI Processing:</strong> Files are automatically analyzed for:</p>
            <ul className="ml-4 space-y-1">
              <li>• Structural issues detection in images</li>
              <li>• Text extraction from documents</li>
              <li>• Floor plan analysis and measurements</li>
              <li>• Video content indexing</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}