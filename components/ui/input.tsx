import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
     className={cn(
       
        "h-auto w-full min-w-0 px-5 py-3",
 
        "rounded-2xl",
       
        "border border-[#e8e2f5] bg-[#faf9ff] text-[#2d1f4e]",
       
        "placeholder:text-[#c4b8e0]",
        
        "focus-visible:border-[#7c5cbf] focus-visible:bg-white focus-visible:outline-none",
        "focus-visible:ring-3 focus-visible:ring-[#7c5cbf]/20",
       
        "disabled:bg-[#f3f0fa] disabled:text-[#c4b8e0] disabled:cursor-not-allowed disabled:opacity-50",
  
        "aria-invalid:border-[#e05cbf] aria-invalid:ring-3 aria-invalid:ring-[#e05cbf]/20",
       
        "transition-colors",
        className
      )}
      {...props}
    />
  )
}

export { Input }
