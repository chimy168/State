"use client"
import { useAppSelector } from "@/lib/hook"

export default function TextCard(){
    // Get global state
   const count = useAppSelector((state) => state.Counter.value)
return(
    <section>
        <p>In another Card: Global State: {count}</p>
    </section>
)
}