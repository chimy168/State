"use client"
import { increment } from "@/lib/features/counter/counterSlice"
import { useAppDispatch, useAppSelector } from "@/lib/hook"

export default function Card(){
    // Get global state
    const count = useAppSelector((state) => state.Counter.value)
    
// dispatch action
  const dispatch = useAppDispatch ()
  return(
    <section>
        <p>Calling Global State: {count}</p>
        <button onClick={() => dispatch(increment())}>Increase Button</button>
    </section>
)
}