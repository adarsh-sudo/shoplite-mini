import { buttonClass } from './buttonStyles';

function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }) {
  return (
    <button
      className={buttonClass(variant, size, className)}
        {...rest}
    >
        {children}
    </button>
  );
}

export default Button;
