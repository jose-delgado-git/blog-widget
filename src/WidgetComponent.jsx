import React, { useEffect, useRef } from 'react';

const WidgetComponent = ({ title = 'Blog Widget', showAnimation = false, ...props }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (showAnimation && window.gsap && ref.current) {
      window.gsap.fromTo(
        ref.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
      );
    }
  }, [showAnimation, title]);

  return (
    <div className="chakra-widget" ref={ref} {...props}>
      <h2>{title}</h2>
      <p>Ceci est un composant de widget de blog.</p>
    </div>
  );
};

export default WidgetComponent;
