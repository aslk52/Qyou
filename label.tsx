import * as React from 'react';
export function Label({children, className='', ...props}:{children:React.ReactNode; className?:string} & React.LabelHTMLAttributes<HTMLLabelElement>){
  return <label className={`text-sm text-gray-600 ${className}`} {...props}>{children}</label>;
}
