import type { SVGProps } from 'react';

export type IconName =
  | 'film'
  | 'scissors'
  | 'case-sensitive'
  | 'type'
  | 'sun'
  | 'palette'
  | 'crop'
  | 'sparkles'
  | 'download'
  | 'check'
  | 'close'
  | 'play'
  | 'pause'
  | 'play-from-start'
  | 'volume'
  | 'volume-off'
  | 'upload'
  | 'chevron-down'
  | 'chevron-up'
  | 'alert'
  | 'repeat'
  | 'undo'
  | 'plus'
  | 'minus'
  | 'expand'
  | 'copy';

interface IconMcpProps extends SVGProps<SVGSVGElement> {
  name: IconName;
}

export function IconMcp({ name, ...props }: IconMcpProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.067}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      width={18}
      height={18}
      {...props}
    >
      <use href={`${import.meta.env.BASE_URL}iconmcp.svg#${name}`} />
    </svg>
  );
}
