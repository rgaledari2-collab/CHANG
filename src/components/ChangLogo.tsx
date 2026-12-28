import React from 'react';
import { CHANG_LOGO_WHITE, CHANG_LOGO_RED } from '../assets/logoBase64';

interface ChangLogoProps {
  className?: string;
  variant?: 'white' | 'red' | 'dark' | 'currentColor';
}

export const ChangLogo: React.FC<ChangLogoProps> = ({
  className = 'h-10 w-auto',
  variant = 'currentColor',
}) => {
  return (
    <span className={`inline-flex items-center justify-center relative select-none ${className}`}>
      {variant === 'white' ? (
        <img
          src={CHANG_LOGO_WHITE}
          alt="لوگوی رسمی آموزشگاه موسیقی چنگ"
          className="w-full h-full max-h-full object-contain"
          decoding="sync"
          loading="eager"
        />
      ) : variant === 'red' ? (
        <img
          src={CHANG_LOGO_RED}
          alt="لوگوی رسمی آموزشگاه موسیقی چنگ"
          className="w-full h-full max-h-full object-contain brightness-[0.82] contrast-[1.08]"
          decoding="sync"
          loading="eager"
        />
      ) : variant === 'dark' ? (
        <img
          src={CHANG_LOGO_WHITE}
          alt="لوگوی رسمی آموزشگاه موسیقی چنگ"
          className="w-full h-full max-h-full object-contain brightness-0"
          decoding="sync"
          loading="eager"
        />
      ) : (
        <>
          {/* Light mode: Rich deep crimson (#8E1B26) matching brand calligraphy */}
          <img
            src={CHANG_LOGO_RED}
            alt="لوگوی آموزشگاه موسیقی چنگ"
            className="w-full h-full max-h-full object-contain brightness-[0.82] contrast-[1.08] dark:hidden"
            decoding="sync"
            loading="eager"
          />
          {/* Dark mode: Crisp warm white-cream for full contrast */}
          <img
            src={CHANG_LOGO_WHITE}
            alt="لوگوی آموزشگاه موسیقی چنگ"
            className="w-full h-full max-h-full object-contain hidden dark:block"
            decoding="sync"
            loading="eager"
          />
        </>
      )}
    </span>
  );
};

