import { useEffect, useState } from 'react';

function Reveal({ as = 'div', className = '', delay = 0, children, ...props }) {
  const [element, setElement] = useState(null);
  const [isVisible, setIsVisible] = useState(() => (
    typeof window === 'undefined' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ));

  useEffect(() => {
    if (!element || isVisible) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [element, isVisible]);

  const Element = as;
  return (
    <Element
      {...props}
      ref={setElement}
      className={`reveal ${className} ${isVisible ? 'is-visible' : ''}`.trim()}
      style={{ ...props.style, '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </Element>
  );
}

export default Reveal;
