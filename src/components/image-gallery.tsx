"use client";
import Image from "next/image";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";

export function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="font-headline">Album của chúng ta</CardTitle>
          <CardDescription>
            Một bộ sưu tập những khoảnh khắc đẹp nhất của chúng ta.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {PlaceHolderImages.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {PlaceHolderImages.map((img: ImagePlaceholder) => (
                <div
                  key={img.id}
                  className="overflow-hidden rounded-lg group relative"
                >
                  <Image
                    src={img.imageUrl}
                    alt={img.description}
                    width={400}
                    height={400}
                    data-ai-hint={img.imageHint}
                    className="aspect-square w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                    onClick={() => setSelectedImage(img.imageUrl)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-lg">
              <p className="text-muted-foreground">Album còn trống.</p>
            </div>
          )}
        </CardContent>
      </Card>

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
