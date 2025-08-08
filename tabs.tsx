'use client';
import * as React from 'react';
const TabsContext = React.createContext<{value:string,setValue:(v:string)=>void}|null>(null);
export function Tabs({value:controlled, defaultValue, onValueChange, children, className=''}:{value?:string; defaultValue?:string; onValueChange?:(v:string)=>void; children:React.ReactNode; className?:string}){
  const [value, setValue] = React.useState(controlled ?? defaultValue ?? '');
  React.useEffect(()=>{ if (controlled!==undefined) setValue(controlled); }, [controlled]);
  return <TabsContext.Provider value={{value, setValue:(v)=>{ setValue(v); onValueChange?.(v);} }}><div className={className}>{children}</div></TabsContext.Provider>;
}
export function TabsList({children,className=''}:{children:React.ReactNode; className?:string}){
  return <div className={`grid grid-cols-2 mb-2 ${className}`}>{children}</div>;
}
export function TabsTrigger({value, children, className='', disabled=false}:{value:string; children:React.ReactNode; className?:string; disabled?:boolean}){
  const ctx = React.useContext(TabsContext)!;
  const active = ctx.value===value;
  return <button disabled={disabled} onClick={()=>ctx.setValue(value)} className={`px-3 py-2 border rounded ${active?'bg-gray-100':''} disabled:opacity-50 ${className}`}>{children}</button>;
}
export function TabsContent({value, children, className=''}:{value:string; children:React.ReactNode; className?:string}){
  const ctx = React.useContext(TabsContext)!;
  if (ctx.value!==value) return null;
  return <div className={className}>{children}</div>;
}
