import type { ReactNode } from "react";

interface CardProps{
   children:ReactNode
   className?:string
}
export function Card({children,className= ''} : CardProps){
    return (
        <div className={`bg-[18181B] border border-zinc-800 rounded-2xl p-6 ${className}`}>
        {children}     
        </div>
    )
}