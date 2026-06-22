import React, { useCallback, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import { getPageByHtmlReference } from './pageRegistry';
import { htmlReferenceFromHref } from './xintraBridgeLinks';

export interface XintraVisualBridgeProps {
  htmlReference: string;
  title: string;
}

export const XintraVisualBridge: React.FC<XintraVisualBridgeProps> = ({ htmlReference, title }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    return () => cleanupRef.current?.();
  }, []);

  const installNavigationBridge = useCallback(() => {
    cleanupRef.current?.();

    const iframe = iframeRef.current;
    if (!iframe) {
      return;
    }

    const iframeDocument = iframe.contentDocument;
    if (!iframeDocument) {
      return;
    }

    const iframePath = iframe.contentWindow?.location.pathname;
    if (!iframePath?.endsWith(`/html/${htmlReference}`)) {
      return;
    }

    iframe.dataset.xintraBridge = 'ready';

    const handleClick = (event: MouseEvent) => {
      const target = event.target as { closest?: (selector: string) => HTMLAnchorElement | null } | null;
      const link = typeof target?.closest === 'function' ? target.closest('a[href]') : undefined;
      const nextHtmlReference = htmlReferenceFromHref(link?.getAttribute('href') ?? null);
      const nextPage = nextHtmlReference ? getPageByHtmlReference(nextHtmlReference) : undefined;

      if (!nextPage) {
        return;
      }

      event.preventDefault();
      navigate(nextPage.path);
    };

    iframeDocument.addEventListener('click', handleClick, true);
    cleanupRef.current = () => iframeDocument.removeEventListener('click', handleClick, true);
  }, [htmlReference, navigate]);

  useEffect(() => {
    let attempts = 0;
    const interval = window.setInterval(() => {
      attempts += 1;
      installNavigationBridge();

      const iframe = iframeRef.current;
      const iframePath = iframe?.contentWindow?.location.pathname;
      const readyState = iframe?.contentDocument?.readyState;
      if ((iframePath?.endsWith(`/html/${htmlReference}`) && readyState !== 'loading') || attempts >= 20) {
        window.clearInterval(interval);
      }
    }, 100);

    installNavigationBridge();
    return () => window.clearInterval(interval);
  }, [htmlReference, installNavigationBridge]);

  return (
    <div
      className="xn-visual-bridge"
      style={{
        background: '#f0f1f7',
        inset: 0,
        position: 'fixed',
        zIndex: 0,
      }}
    >
      <iframe
        className="xn-visual-bridge__frame"
        onLoad={installNavigationBridge}
        ref={iframeRef}
        src={`/html/${htmlReference}`}
        style={{
          border: 0,
          display: 'block',
          height: '100%',
          width: '100%',
        }}
        title={`Xintra visual contract: ${title}`}
      />
    </div>
  );
};
