import { Download } from "lucide-react"

export const AnimatedBorderButton = ({children}) => {
    return (
    <button className="rlative bg-transparent border border-border
    text-foreground hover:border-primary/50 transition-all duration-1000 
     focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
    focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed grouo
    px-8 py-4 text-lg font-medium rounded-full rounded-full overflow-visible animated-border" >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </span>
    </button>
    );
}