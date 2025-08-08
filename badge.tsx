import * as React from 'react';
export function Badge({children, variant='default', className=''}:{children:React.ReactNode; variant?:'default'|'secondary'|'outline'; className?:string}){
  const styles = variant==='secondary' ? 'bg-gray-100' : (variant==='outline' ? 'border' : 'bg-black text-white');
  return <span className={`rounded px-2 py-0.5 text-sm ${styles} ${className}`}>{children}</span>;
}
