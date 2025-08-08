import * as React from 'react';
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export function Input(props: InputProps){
  const { className='', ...rest } = props;
  return <input className={`border rounded px-3 py-2 ${className}`} {...rest} />;
}
export default Input;
