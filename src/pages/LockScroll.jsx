// utils/lockScrollFixed.js
export const lockScroll = () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.dataset.lockScroll = scrollY; // store scroll for restore
  };
  
  export const unlockScroll = () => {
    const scrollY = parseInt(document.body.dataset.lockScroll || '0', 10);
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.removeAttribute('data-lock-scroll');
    window.scrollTo(0, scrollY);
  };
  