"use client";
import { ChevronDown, ChevronUp, RefreshCcw } from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { useEffect, useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export default function Counter() {
  const [counter, setCounter] = useState(0);
  const [step, setStep] = useState(1);
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(100);

  useEffect(() => {
    const savedCounter = localStorage.getItem("counter");
    if (savedCounter != null) {
      setCounter(Number(savedCounter));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("counter", counter.toString());
  }, [counter]);

  return (
    <div className="grid place-items-center h-screen bg-gray-200">
      <Card className="">
        <CardHeader>
          <CardTitle>Counter</CardTitle>
          <CardAction>
            <Button onClick={() => setCounter(0)}>
              <RefreshCcw />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex">
            <Label className="min-w-14 font-semibold">Step :</Label>
            <Input
              value={step}
              onChange={(event) => setStep(Number(event.target.value))}
            ></Input>
          </div>
        </CardContent>
        <CardFooter className="">
          <Label className="min-w-14 font-semibold">Count :</Label>
          <div className="flex justify-center items-center gap-2 bg-primary text-primary-foreground rounded w-full">
            <Input
              value={maxValue}
              onChange={(event) =>
                setMaxValue(Math.max(Number(event.target.value), minValue))
              }
              className="border-none focus-visible:ring-0"
            ></Input>
            <Button
              onClick={() =>
                setCounter((counter) => Math.min(counter + step, maxValue))
              }
            >
              <ChevronUp />
            </Button>
            <p className="mx-4">{counter}</p>
            <Button
              onClick={() =>
                setCounter((counter) => Math.max(counter - step, minValue))
              }
            >
              <ChevronDown />
            </Button>
            <Input
              value={minValue}
              onChange={(event) =>
                setMinValue(Math.min(Number(event.target.value), maxValue))
              }
              className="border-none focus-visible:ring-0"
            ></Input>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
