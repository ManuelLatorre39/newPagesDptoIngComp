import { cn } from '@/lib/utils';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

function Accordion({ children, type = 'single', className, defaultValue, ...props }) {
  const [openItems, setOpenItems] = useState(
    defaultValue ? (Array.isArray(defaultValue) ? defaultValue : [defaultValue]) : []
  );

  const toggle = (value) => {
    setOpenItems((prev) => {
      if (type === 'single') {
        return prev.includes(value) ? [] : [value];
      }
      return prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value];
    });
  };

  return (
    <div className={cn('w-full', className)} {...props}>
      {typeof children === 'function'
        ? children({ openItems, toggle })
        : Array.isArray(children)
        ? children.map((child) =>
            child ? { ...child, props: { ...child.props, openItems, toggle } } : null
          )
        : children
        ? { ...children, props: { ...children.props, openItems, toggle } }
        : null}
    </div>
  );
}

function AccordionItem({ value, children, openItems = [], toggle, className, ...props }) {
  const isOpen = openItems.includes(value);

  return (
    <div className={cn('border-b', className)} {...props}>
      {Array.isArray(children)
        ? children.map((child) =>
            child ? { ...child, props: { ...child.props, isOpen, onToggle: () => toggle(value) } } : null
          )
        : children
        ? { ...children, props: { ...children.props, isOpen, onToggle: () => toggle(value) } }
        : null}
    </div>
  );
}

function AccordionTrigger({ children, className, isOpen, onToggle, ...props }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        'flex flex-1 w-full items-center justify-between py-4 font-medium transition-all hover:underline cursor-pointer text-left',
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown
        className={cn('h-4 w-4 shrink-0 transition-transform duration-200', isOpen && 'rotate-180')}
      />
    </button>
  );
}

function AccordionContent({ children, className, isOpen, ...props }) {
  if (!isOpen) return null;

  return (
    <div className={cn('overflow-hidden pb-4 pt-0 text-sm', className)} {...props}>
      {children}
    </div>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
