import * as React from 'react';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md';
}
const variantClasses = {
  default: 'bg-black text-white hover:opacity-90',
  secondary: 'bg-gray-100 hover:bg-gray-200',
  outline: 'border hover:bg-gray-50',
  ghost: 'hover:bg-gray-50',
  link: 'text-blue-600 underline p-0 h-auto'
};
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button({variant='default', size='md', className='', ...props}, ref){
  const sizeCls = size==='sm' ? 'px-2 py-1 text-sm' : 'px-3 py-2';
  return <button ref={ref} className={`rounded ${sizeCls} ${variantClasses[variant]} ${className}`} {...props} />;
});
export default Button;
