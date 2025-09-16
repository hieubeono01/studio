"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Wand2, Send, Heart } from "lucide-react";
import { generatePersonalizedLoveMessage } from "@/ai/flows/generate-personalized-love-message";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "./ui/scroll-area";

const noteSchema = z.object({
  message: z.string().min(3, "Your message is too short.").max(500, "Your message is too long."),
});

type NoteFormValues = z.infer<typeof noteSchema>;

interface LoveNote {
  id: string;
  message: string;
  timestamp: Date;
}

export function LoveNotesSection({ daysOfLove }: { daysOfLove: number }) {
  const { toast } = useToast();
  const [notes, setNotes] = useState<LoveNote[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const form = useForm<NoteFormValues>({
    resolver: zodResolver(noteSchema),
    defaultValues: { message: "" },
  });

  const handleGenerateMessage = async () => {
    setIsGenerating(true);
    try {
      const result = await generatePersonalizedLoveMessage({ daysOfLove });
      form.setValue("message", result.message);
    } catch (error) {
      console.error("AI message generation failed:", error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "Couldn't generate a message. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const onSubmit = (data: NoteFormValues) => {
    // Here you would typically save to Firestore
    const newNote: LoveNote = {
      id: new Date().toISOString(),
      message: data.message,
      timestamp: new Date(),
    };
    setNotes([newNote, ...notes]);
    form.reset();

    toast({
      title: "Note Saved!",
      description: "Your sweet message has been kept safe.",
    });
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center">
          <Heart className="w-6 h-6 mr-2 text-primary" />
          Love Notes
        </CardTitle>
        <CardDescription>
          Leave a sweet message for your loved one.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Your message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Whisper something sweet..."
                      className="resize-none"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-between items-center">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleGenerateMessage}
                disabled={isGenerating}
              >
                <Wand2 className="mr-2 h-4 w-4" />
                {isGenerating ? "Generating..." : "Generate with AI"}
              </Button>
              <Button type="submit" size="sm">
                Send
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </Form>
        <div className="flex-grow mt-4">
           <ScrollArea className="h-[250px] pr-4">
              {notes.length > 0 ? (
                <div className="space-y-4">
                  {notes.map((note) => (
                    <div key={note.id} className="bg-muted/50 p-3 rounded-lg text-sm">
                      <p className="whitespace-pre-wrap">{note.message}</p>
                      <p className="text-xs text-muted-foreground mt-2 text-right">
                        {note.timestamp.toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-10">
                  <p>No messages yet.</p>
                  <p>Be the first to write one!</p>
                </div>
              )}
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
