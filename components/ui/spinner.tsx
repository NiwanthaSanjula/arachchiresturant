import { cn } from "@/lib/utils";
import { ImSpinner3 } from "react-icons/im";

interface SpinnerProps {
    className?: string;
    size?: number;
}

export default function Spinner({ className, size = 20 }: SpinnerProps) {
    return (
        <ImSpinner3 className={cn("animate-spin text-dark", className)} size={size} />
    )
}