import type { CSSProperties, ReactNode } from 'react';
import './iphone-14-pro.css';

/**
 * iPhone 14 Pro frame (devices.css, MIT). The screen is 390 × 830 CSS px; the wrapper scales the whole device with `zoom`,
 * set per breakpoint in the caller's CSS through `className`. Screen props go on the screen element (role, ids, style).
 */
export function IPhone({
  children,
  className = '',
  screen,
}: {
  children: ReactNode;
  className?: string;
  screen?: { className?: string; style?: CSSProperties } & Record<string, unknown>;
}) {
  const { className: sc = '', ...rest } = screen ?? {};
  return (
    <div className={`iphone ${className}`}>
      <div className="device device-iphone-14-pro">
        <div className="device-frame">
          <div className={`device-screen ${sc}`} {...rest}>
            {children}
          </div>
        </div>
        <div className="device-stripe" aria-hidden="true" />
        <div className="device-header" aria-hidden="true" />
        <div className="device-sensors" aria-hidden="true" />
        <div className="device-btns" aria-hidden="true" />
        <div className="device-power" aria-hidden="true" />
        <div className="device-home" aria-hidden="true" />
      </div>
    </div>
  );
}
