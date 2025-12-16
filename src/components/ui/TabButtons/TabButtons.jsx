'use client'
import classNames from 'classnames'
import styles from './TabButtons.module.css'
import { useEffect, useRef, useState } from 'react';

export const TabButtons = ({data  = [], value = 0, align = "start", className, onChange}) => {
 
  const headerClasses = classNames(
    className,
    styles.tab_header,
    // align === 'start' && styles.align_start,
    // align === 'center' && styles.align_center,
    // align === 'end' && styles.align_end
  )

  const activeTabRef = useRef(null);
  const [indicatorWidth, setIndicatorWidth] = useState('0%');
  const [indicatorLeft, setIndicatorLeft] = useState(0);

  useEffect(() => {
    if (activeTabRef.current) {
      setIndicatorWidth(`${activeTabRef.current.offsetWidth}px`);
      setIndicatorLeft(activeTabRef.current.offsetLeft);
    }
  }, [value]);

  return (
    <div className={headerClasses}>
      {data.map((tab, index) => (
        <button
          key={index}
          ref={index === value ? activeTabRef : null}
          type='button'
          className={`${styles.tab} ${index === value ? styles.active : ''}`}
          onClick={() => onChange(index)}
        >
          {tab.icon && <span className={styles.icon}>{tab.icon}</span>}
          {tab.label}
        </button>
      ))}
      <span 
        className={styles.tab_indicator}
        style={{
          width: indicatorWidth,
          height: '2px',
          background: 'var(--clr-primary-main)',
          display: 'inline-block',
          position: 'absolute',
          top: 'calc(100% - 1px)',
          left: indicatorLeft,
          transition: 'all var(--transition-default)'
        }}
      ></span>
    </div>
  )
}
