'use client';
import * as React from 'react';
export function Select({value, onValueChange, children}:{value?:string; onValueChange?:(v:string)=>void; children:React.ReactNode}){
  // We'll render children; SelectTrigger shows a <select> we control via context
  return <div className="w-full">{children as any}</div>;
}
export function SelectTrigger({children}:{children:React.ReactNode}){ return <div>{children}</div>; }
export function SelectValue({placeholder}:{placeholder?:string}){ return <span className="text-sm text-gray-600">{placeholder}</span>; }
export function SelectContent({children}:{children:React.ReactNode}){ return <div className="hidden">{children}</div>; }
export function SelectItem({value, children}:{value:string; children:React.ReactNode}){ return <option value={value}>{children}</option>; }
export function NativeSelect({value, onChange, children}:{value?:string; onChange?:(v:string)=>void; children:React.ReactNode}){
  return <select className="border rounded px-3 py-2 w-full" value={value} onChange={(e)=>onChange?.(e.target.value)}>{children}</select>;
}
