import React from 'react';

type Props = { children: React.ReactNode };

export const I18nProvider: React.FC<Props> = ({ children }) => {
  // Minimal stub provider; replace with real i18n context when available
  return <>{children}</>;
};
