import type { CSSProperties } from 'react';

export const isHex = (color: string) => color.startsWith('#');

export const getStatusStyles = (color: string) => {
  if (isHex(color)) {
    return {
      badge: {
        style: { backgroundColor: `${color}20`, color: color, border: `1px solid ${color}40` } as CSSProperties,
        className: 'inline-flex items-center rounded-md px-2 py-1 text-xs font-medium'
      },
      dot: {
        style: { backgroundColor: color } as CSSProperties,
        className: 'h-2.5 w-2.5 rounded-full'
      },
      ring: {
        style: { borderColor: color } as CSSProperties,
        className: 'border-l-4'
      }
    };
  }

  const textColor = color.replace('bg-', 'text-').replace('500', '700');
  return {
    badge: {
      className: `inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${textColor} bg-gray-50 ring-gray-500/10`,
      style: undefined as CSSProperties | undefined,
    },
    dot: {
      className: `h-2.5 w-2.5 rounded-full ${color}`,
      style: undefined as CSSProperties | undefined,
    },
    ring: {
      className: `border-l-4 ${color.replace('bg-', 'border-')}`,
      style: undefined as CSSProperties | undefined,
    }
  };
};
