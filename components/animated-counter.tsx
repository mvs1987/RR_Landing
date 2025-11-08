"use client"

import { useCounterAnimation } from "@/lib/hooks/use-counter-animation"
import { memo } from "react"

interface AnimatedCounterProps {
  end: number
  start?: number
  duration?: number
  decimals?: number
  suffix?: string
  className?: string
}

export const AnimatedCounter = memo(function AnimatedCounter({
  end,
  start = 0,
  duration = 2000,
  decimals = 0,
  suffix = "",
  className = "",
}: AnimatedCounterProps) {
  const { count, ref } = useCounterAnimation({ start, end, duration, decimals })

  return (
    <span ref={ref} className={className}>
      {count}
      {suffix}
    </span>
  )
})
