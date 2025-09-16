"use client";

import { format } from "date-fns";
import { Calendar as CalendarIcon, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface LoveCounterProps {
  days: number;
  months: number;
  years: number;
  startDate: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
}

export function LoveCounter({
  days,
  months,
  years,
  startDate,
  onDateChange,
}: LoveCounterProps) {
  const CounterBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center justify-center bg-card/80 p-6 rounded-lg shadow-inner text-center w-32 h-32 backdrop-blur-sm border border-white/20">
      <span className="text-4xl font-bold font-headline text-primary">
        {value}
      </span>
      <span className="text-sm text-muted-foreground mt-1">{label}</span>
    </div>
  );

  return (
    <section className="relative w-full py-16 md:py-24 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 via-background to-accent/20">
      <div className="absolute inset-0 flex items-center justify-center">
        <Heart className="w-1/2 h-1/2 text-primary/5 animate-pulse" />
      </div>
      <div className="relative container mx-auto flex flex-col items-center justify-center text-center">
        <h2 className="font-romantic text-4xl md:text-5xl font-bold tracking-tight">
          Hành trình tình yêu của chúng ta
        </h2>
        <div className="mt-4 flex items-center gap-4 font-headline text-2xl">
          <span>Đăng Hiếu</span>
          <Heart className="w-6 h-6 text-primary" />
          <span>Thanh Ngân</span>
        </div>
        <div className="mt-8 flex flex-wrap justify-center items-center gap-4 md:gap-8">
          <CounterBox value={years} label="Năm Yêu Thương" />
          <CounterBox value={months} label="Tháng Bên Nhau" />
          <CounterBox value={days} label="Ngày Yêu" />
        </div>
        <div className="mt-8">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-[280px] justify-start text-left font-normal bg-card",
                  !startDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate ? format(startDate, "PPP") : <span>Chọn một ngày</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={onDateChange}
                initialFocus
                disabled={(date) => date > new Date()}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </section>
  );
}
