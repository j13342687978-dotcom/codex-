import { useTranslation } from 'react-i18next';

export function ApiKeyFunPromotionHeader(_props: { onOpen: (url: string) => void }) {
  const { t } = useTranslation();

  return (
    <header className="apikey-fun-header-brand">
      <div className="apikey-fun-brand-main">
        <div className="apikey-fun-brand-text">
          <h1>{t('apiKeyFun.eyebrow', 'API')}</h1>
        </div>
      </div>
    </header>
  );
}
