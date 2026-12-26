// Adapted from shadcn/ui's New York button. Use standalone CSS instead of the Tailwind runtime.
import { cva } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';
const variants = cva('btn', {
  variants: {
    variant: { default: 'primary', outline: 'outline' },
    size: { default: 'regular', sm: 'small' },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});
export function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot : 'button';
  return <Comp data-slot="button" className={variants({ variant, size, className })} {...props} />;
}
