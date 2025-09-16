"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Upload, X, AlertCircle } from "lucide-react";
import {
  ref,
  uploadBytes,
  listAll,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface GalleryImage {
  url: string;
  name: string;
}

export function ImageGallery() {
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [fileToUpload, setFileToUpload] = useState<File | null>(null);
  const [imageToDelete, setImageToDelete] = useState<GalleryImage | null>(null);


  const { toast } = useToast();

  const fetchImages = async () => {
    const listRef = ref(storage, "gallery-images");
    try {
      const res = await listAll(listRef);
      const urls = await Promise.all(
        res.items.map(async (itemRef) => ({
          url: await getDownloadURL(itemRef),
          name: itemRef.name,
        }))
      );
      setImages(urls);
    } catch (error) {
      console.error("Error fetching images:", error);
      toast({
        variant: "destructive",
        title: "Lỗi tải ảnh",
        description: "Không thể tải album ảnh của bạn.",
      });
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFileToUpload(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!fileToUpload) return;

    setUploading(true);
    setUploadProgress(0);

    const storageRef = ref(storage, `gallery-images/${Date.now()}_${fileToUpload.name}`);

    try {
      await uploadBytes(storageRef, fileToUpload, {
        onTaskState: (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progress);
        },
      });

      await fetchImages(); // Refresh gallery
      
      toast({
        title: "Tải lên thành công!",
        description: "Kỷ niệm mới của bạn đã được thêm vào album.",
      });
    } catch (error) {
      console.error("Upload failed:", error);
      toast({
        variant: "destructive",
        title: "Tải lên thất bại",
        description: "Đã có lỗi xảy ra khi tải ảnh lên.",
      });
    } finally {
      setUploading(false);
      setIsUploadDialogOpen(false);
      setFileToUpload(null);
    }
  };
  
  const handleDelete = async () => {
    if (!imageToDelete) return;

    const imageRef = ref(storage, `gallery-images/${imageToDelete.name}`);
    
    try {
      await deleteObject(imageRef);
      await fetchImages(); // Refresh gallery
      toast({
        title: "Đã xóa ảnh",
        description: "Kỷ niệm đã được xóa khỏi album.",
      });
    } catch (error) {
      console.error("Delete failed:", error);
       toast({
        variant: "destructive",
        title: "Xóa thất bại",
        description: "Đã có lỗi xảy ra khi xóa ảnh.",
      });
    } finally {
      setImageToDelete(null);
    }
  };

  return (
    <>
      <Card className="h-full">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">Album của chúng ta</CardTitle>
            <CardDescription>
              Một bộ sưu tập những khoảnh khắc đẹp nhất của chúng ta.
            </CardDescription>
          </div>
          <Button size="sm" onClick={() => setIsUploadDialogOpen(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Tải ảnh lên
          </Button>
        </CardHeader>
        <CardContent>
          {images.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.map((img) => (
                <div
                  key={img.url}
                  className="overflow-hidden rounded-lg group relative"
                >
                  <Image
                    src={img.url}
                    alt="Kỷ niệm"
                    width={400}
                    height={400}
                    className="aspect-square w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                    onClick={() => setSelectedImage(img.url)}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                     <AlertDialogTrigger asChild>
                       <Button variant="destructive" size="icon" onClick={() => setImageToDelete(img)}>
                          <X className="h-4 w-4" />
                       </Button>
                    </AlertDialogTrigger>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-lg">
              <p className="text-muted-foreground">Album còn trống.</p>
              <p className="text-sm text-muted-foreground">Hãy thêm vào những kỷ niệm đầu tiên!</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upload Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tải lên một kỷ niệm mới</DialogTitle>
            <DialogDescription>
              Chọn một bức ảnh ghi lại một khoảnh khắc đặc biệt.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Input id="picture" type="file" onChange={handleFileChange} disabled={uploading} />
            {uploading && (
              <div className="space-y-2">
                <Progress value={uploadProgress} />
                <p className="text-sm text-muted-foreground text-center">
                  Đang tải lên... {Math.round(uploadProgress)}%
                </p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsUploadDialogOpen(false)}
              disabled={uploading}
            >
              Hủy
            </Button>
            <Button onClick={handleUpload} disabled={!fileToUpload || uploading}>
              {uploading ? 'Đang tải...' : 'Tải lên'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!imageToDelete} onOpenChange={(open) => !open && setImageToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bạn có chắc chắn muốn xóa?</AlertDialogTitle>
            <AlertDialogDescription>
              Hành động này không thể được hoàn tác. Kỷ niệm này sẽ bị xóa vĩnh viễn.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setImageToDelete(null)}>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Xóa</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Image Preview Dialog */}
      <Dialog
        open={!!selectedImage}
        onOpenChange={() => setSelectedImage(null)}
      >
        <DialogContent className="max-w-3xl p-0">
          <Image
            src={selectedImage || "https://picsum.photos/seed/1/1200/800"}
            alt="Xem trước hình ảnh đã chọn"
            width={1200}
            height={800}
            className="rounded-lg object-contain"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
