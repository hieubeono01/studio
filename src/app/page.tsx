"use client";

import { useState, useEffect, useMemo } from "react";
import { differenceInDays, differenceInMonths, differenceInYears } from "date-fns";
import { Heart } from "lucide-react";

import { LoveCounter } from "@/components/love-counter";
import { LoveNotesSection } from "@/components/love-notes-section";
import { ImageGallery } from "@/components/image-gallery";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const savedDate = localStorage.getItem("loveStartDate");
    if (savedDate) {
      setStartDate(new Date(savedDate));
    } else {
      setStartDate(new Date());
    }
  }, []);

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setStartDate(date);
      localStorage.setItem("loveStartDate", date.toISOString());
    }
  };

  const { days, months, years } = useMemo(() => {
    if (!startDate) return { days: 0, months: 0, years: 0 };
    const now = new Date();
    return {
      days: differenceInDays(now, startDate),
      months: differenceInMonths(now, startDate),
      years: differenceInYears(now, startDate),
    };
  }, [startDate]);

  if (!isClient) {
    return null; // or a loading skeleton
  }

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
            <Heart className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-xl font-headline font-bold">Hello Tella😈😈😈</h1>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="flex-1 container py-8">
        <LoveCounter
          days={days}
          months={months}
          years={years}
          startDate={startDate}
          onDateChange={handleDateChange}
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <LoveNotesSection daysOfLove={days} />
          </div>
          <div className="lg:col-span-3">
            <ImageGallery />
          </div>
        </div>
      </main>
      <footer className="py-6 md:px-8 md:py-0 border-t">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground">
            Làm với <Heart className="inline h-4 w-4 text-primary animate-pulse" /> cho tình yêu của tôi.
          </p>
        </div>
      </footer>
    </div>
  );
}
