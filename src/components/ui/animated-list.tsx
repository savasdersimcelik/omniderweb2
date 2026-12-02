"use client"

import React, {
  useEffect,
  useMemo,
  useState,
  type ComponentPropsWithoutRef,
} from "react"
import { AnimatePresence, motion, type MotionProps } from "motion/react"

import { cn } from "@/lib/utils"

export function AnimatedListItem({ children }: { children: React.ReactNode }) {
  const animations: MotionProps = {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1, originY: 0 },
    exit: { scale: 0, opacity: 0 },
    transition: { type: "spring", stiffness: 350, damping: 40 },
  }

  return (
    <motion.div {...animations} layout className="mx-auto w-full">
      {children}
    </motion.div>
  )
}

export interface AnimatedListProps extends ComponentPropsWithoutRef<"div"> {
  children: React.ReactNode
  delay?: number
  /** Keep cycling through children forever (sliding window). */
  loop?: boolean
}

export const AnimatedList = React.memo(
  ({
    children,
    className,
    delay = 1000,
    loop = false,
    ...props
  }: AnimatedListProps) => {
    const [tick, setTick] = useState(0)
    const childrenArray = useMemo(
      () => React.Children.toArray(children),
      [children]
    )
    const length = childrenArray.length

    useEffect(() => {
      if (length === 0) return
      if (!loop && tick >= length - 1) return

      const timeout = setTimeout(() => {
        setTick((value) => value + 1)
      }, delay)

      return () => clearTimeout(timeout)
    }, [tick, delay, length, loop])

    const itemsToShow = useMemo(() => {
      if (length === 0) return []

      if (!loop) {
        return childrenArray.slice(0, tick + 1).reverse()
      }

      const windowSize = Math.min(length, tick + 1)
      const items: React.ReactNode[] = []

      for (let offset = 0; offset < windowSize; offset += 1) {
        const absolute = tick - offset
        const childIndex = absolute % length
        const child = childrenArray[childIndex] as React.ReactElement
        items.push(
          React.cloneElement(child, {
            key: `${absolute}-${child.key ?? childIndex}`,
          })
        )
      }

      return items
    }, [childrenArray, length, loop, tick])

    return (
      <div
        className={cn(`flex flex-col items-center gap-4`, className)}
        {...props}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {itemsToShow.map((item) => (
            <AnimatedListItem key={(item as React.ReactElement).key}>
              {item}
            </AnimatedListItem>
          ))}
        </AnimatePresence>
      </div>
    )
  }
)

AnimatedList.displayName = "AnimatedList"
