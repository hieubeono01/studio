"use client";
import Image from "next/image";
import { useState } from "react";
import { Upload, X } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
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

export function ImageGallery() {
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { toast } = useToast();

  const handleUpload = () => {
    // This is a placeholder for actual file upload logic to Firebase Storage
    toast({
      title: "Tải lên chưa được triển khai",
      description: "Kết nối với Firebase Storage để bật tính năng tải ảnh lên.",
    });
    setIsUploadDialogOpen(false);
  };

  return (
    <>
      <Card className="h-full">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">Album của chúng ta</CardTitle>
            <CardDescription>Một bộ sưu tập những khoảnh khắc đẹp nhất của chúng ta.</CardDescription>
          </div>
          <Button size="sm" onClick={() => setIsUploadDialogOpen(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Tải ảnh lên
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {PlaceHolderImages.map((img) => (
              <div
                key={img.id}
                className="overflow-hidden rounded-lg cursor-pointer group relative"
                onClick={() => setSelectedImage(img.imageUrl)}
              >
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  width={400}
                  height={400}
                  className="aspect-square w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={img.imageHint}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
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
            <Input id="picture" type="file" />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsUploadDialogOpen(false)}
            >
              Hủy
            </Button>
            <Button onClick={handleUpload}>Tải lên</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Image Preview Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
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
