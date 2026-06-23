import { useEffect } from 'react';

export const useDocumentTitle = (title) => {
  useEffect(() => {
    if (title) {
      document.title = `Plataforma Universitaria | ${title}`;
    } else {
      document.title = 'Plataforma Universitaria - UTM';
    }
  }, [title]);
};
