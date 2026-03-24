import { Check, Languages, MonitorCog, MoonStar, SunMedium } from 'lucide-react';
import toast from 'react-hot-toast';
import { ThemeMode, useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

type QuickPreferencesProps = {
  className?: string;
  showLabels?: boolean;
};

const themeOptions: ThemeMode[] = ['light', 'dark', 'system'];

const QuickPreferences = ({ className = '', showLabels = false }: QuickPreferencesProps) => {
  const { t, language, setLanguage, supportedLanguages } = useLanguage();
  const { mode, setMode, resolvedTheme } = useTheme();

  const currentLanguage = supportedLanguages.find((item) => item.code === language);

  const handleLanguageChange = (nextLanguage: typeof language) => {
    setLanguage(nextLanguage);
    toast.success(`${t('settings.languageApplied')}: ${supportedLanguages.find((item) => item.code === nextLanguage)?.label || nextLanguage}`);
  };

  const handleThemeChange = (nextMode: ThemeMode) => {
    setMode(nextMode);
    toast.success(`${t('settings.displayApplied')}: ${t(`settings.theme.${nextMode}`)}`);
  };

  const currentThemeIcon = mode === 'dark'
    ? MoonStar
    : mode === 'system'
      ? MonitorCog
      : SunMedium;

  const ThemeIcon = currentThemeIcon;

  return (
    <div className={`flex items-center gap-2 ${className}`.trim()}>
      <div className='dropdown dropdown-end'>
        <button
          type='button'
          tabIndex={0}
          className='quick-pref-trigger btn btn-ghost btn-circle md:btn-sm md:w-auto md:px-3 md:rounded-full'
          title={t('settings.language')}
          aria-label={t('settings.language')}
        >
          <Languages className='size-5' />
          {showLabels && (
            <span className='hidden md:inline text-xs font-semibold uppercase'>
              {currentLanguage?.code || language}
            </span>
          )}
        </button>
        <ul tabIndex={0} className='quick-pref-menu dropdown-content menu mt-3 w-56 rounded-2xl bg-base-100 p-2 shadow-2xl'>
          <li className='menu-title px-3 pb-2 text-[11px] uppercase tracking-[0.24em] text-base-content/55'>
            <span>{t('settings.language')}</span>
          </li>
          {supportedLanguages.map((item) => (
            <li key={item.code}>
              <button
                type='button'
                onClick={() => handleLanguageChange(item.code)}
                className='flex items-center justify-between rounded-xl'
              >
                <span>{item.label}</span>
                <span className='flex items-center gap-2 text-xs uppercase text-base-content/60'>
                  {item.code}
                  {language === item.code && <Check className='size-4 text-secondary' />}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className='dropdown dropdown-end'>
        <button
          type='button'
          tabIndex={0}
          className='quick-pref-trigger btn btn-ghost btn-circle md:btn-sm md:w-auto md:px-3 md:rounded-full'
          title={t('settings.display')}
          aria-label={t('settings.display')}
        >
          <ThemeIcon className='size-5' />
          {showLabels && (
            <span className='hidden md:inline text-xs font-semibold uppercase'>
              {mode === 'system' ? resolvedTheme : mode}
            </span>
          )}
        </button>
        <ul tabIndex={0} className='quick-pref-menu dropdown-content menu mt-3 w-56 rounded-2xl bg-base-100 p-2 shadow-2xl'>
          <li className='menu-title px-3 pb-2 text-[11px] uppercase tracking-[0.24em] text-base-content/55'>
            <span>{t('settings.display')}</span>
          </li>
          {themeOptions.map((themeOption) => (
            <li key={themeOption}>
              <button
                type='button'
                onClick={() => handleThemeChange(themeOption)}
                className='flex items-center justify-between rounded-xl'
              >
                <span>{t(`settings.theme.${themeOption}`)}</span>
                <span className='flex items-center gap-2 text-xs uppercase text-base-content/60'>
                  {themeOption}
                  {mode === themeOption && <Check className='size-4 text-secondary' />}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default QuickPreferences;