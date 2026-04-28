import { cn } from "@/lib/utils"

export const LidarGrid = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "absolute inset-0 z-0 h-full w-full bg-lidar-grid",
        className
      )}
    />
  )
}
