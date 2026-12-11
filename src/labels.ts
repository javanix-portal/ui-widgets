/** Every string the components own. Pass `Partial<Labels>` to any component; missing keys fall back to English. */
export interface Labels {
  skipToContent: string
  /** Name of the app switcher button and of its panel. */
  apps: string
  appsEmpty: string
  openNavigation: string
  closeNavigation: string
  /** Header button that hides the permanent sidebar (wide layout, `sidebarCollapsible`). */
  hideNavigation: string
  showNavigation: string
  /** Name of the navigation landmark. */
  navigation: string
  /** Name of the profile menu. */
  account: string
  signedInAs: string
  signOut: string
  settings: string
  language: string
  cancel: string
  /** Heading of the account data block. */
  dataTitle: string
  exportData: string
  /** The export button while the file is being made. */
  exporting: string
  deleteAccount: string
  deleteAccountTitle: string
  deleteAccountConfirm: string
  /** Shown when a request failed and the app gave no text of its own. */
  genericError: string
  /** The sign-in link's default text. */
  signIn: string
  /** The sign-in screen's notice after a session ended. */
  sessionEnded: string
  /** Heading of the About group. */
  aboutTitle: string
  /** Row label for the app version. */
  aboutVersion: string
  aboutServerVersion: string
  aboutLicence: string
  aboutSource: string
  /** Server version row while it loads. */
  loading: string
  /** Server version row when the request failed. */
  unavailable: string
  /** Appended (for assistive tech) to the name of a link that opens a new tab. */
  opensInNewTab: string
  /** Value of a link row that opens a page (Privacy Policy, Terms of Use). */
  openLink: string
  /** Link text and row label for the privacy policy. */
  privacyPolicy: string
  /** Link text and row label for the terms of use. */
  termsOfUse: string
  /** Name of the footer landmark that holds the legal links. */
  legalLinks: string
}

export type LabelLocale = 'en' | 'ru' | 'uk'

export const defaultLabels: Labels = {
  skipToContent: 'Skip to content',
  apps: 'Apps',
  appsEmpty: 'No apps available',
  openNavigation: 'Open navigation',
  closeNavigation: 'Close navigation',
  hideNavigation: 'Hide navigation',
  showNavigation: 'Show navigation',
  navigation: 'Navigation',
  account: 'Account',
  signedInAs: 'Signed in as',
  signOut: 'Sign out',
  settings: 'Settings',
  language: 'Language',
  cancel: 'Cancel',
  dataTitle: 'Account data',
  exportData: 'Export my data',
  exporting: 'Preparing…',
  deleteAccount: 'Delete account',
  deleteAccountTitle: 'Delete account?',
  deleteAccountConfirm: 'Delete account',
  genericError: 'Something went wrong. Try again.',
  signIn: 'Sign in',
  sessionEnded: 'Your session has ended. Please sign in again.',
  aboutTitle: 'About',
  aboutVersion: 'Version',
  aboutServerVersion: 'Server version',
  aboutLicence: 'Licence',
  aboutSource: 'Source code',
  loading: 'Loading…',
  unavailable: 'Unavailable',
  opensInNewTab: 'opens in a new tab',
  openLink: 'Open',
  privacyPolicy: 'Privacy Policy',
  termsOfUse: 'Terms of Use',
  legalLinks: 'Legal',
}

/** Ready-made catalogues for the locales the sibling apps ship (same wording as their own settings screens). */
export const labelsByLocale: Record<LabelLocale, Labels> = {
  en: defaultLabels,
  ru: {
    skipToContent: 'Перейти к содержимому',
    apps: 'Приложения',
    appsEmpty: 'Нет доступных приложений',
    openNavigation: 'Открыть навигацию',
    closeNavigation: 'Закрыть навигацию',
    hideNavigation: 'Скрыть навигацию',
    showNavigation: 'Показать навигацию',
    navigation: 'Навигация',
    account: 'Аккаунт',
    signedInAs: 'Вы вошли как',
    signOut: 'Выйти',
    settings: 'Настройки',
    language: 'Язык',
    cancel: 'Отмена',
    dataTitle: 'Данные аккаунта',
    exportData: 'Экспортировать мои данные',
    exporting: 'Готовим файл…',
    deleteAccount: 'Удалить аккаунт',
    deleteAccountTitle: 'Удалить аккаунт?',
    deleteAccountConfirm: 'Удалить аккаунт',
    genericError: 'Что-то пошло не так. Попробуйте ещё раз.',
    signIn: 'Войти',
    sessionEnded: 'Сеанс завершён. Войдите снова.',
    aboutTitle: 'О приложении',
    aboutVersion: 'Версия',
    aboutServerVersion: 'Версия сервера',
    aboutLicence: 'Лицензия',
    aboutSource: 'Исходный код',
    loading: 'Загрузка…',
    unavailable: 'Недоступно',
    opensInNewTab: 'открывается в новой вкладке',
    openLink: 'Открыть',
    privacyPolicy: 'Политика конфиденциальности',
    termsOfUse: 'Условия использования',
    legalLinks: 'Правовая информация',
  },
  uk: {
    skipToContent: 'Перейти до вмісту',
    apps: 'Застосунки',
    appsEmpty: 'Немає доступних застосунків',
    openNavigation: 'Відкрити навігацію',
    closeNavigation: 'Закрити навігацію',
    hideNavigation: 'Сховати навігацію',
    showNavigation: 'Показати навігацію',
    navigation: 'Навігація',
    account: 'Обліковий запис',
    signedInAs: 'Ви увійшли як',
    signOut: 'Вийти',
    settings: 'Налаштування',
    language: 'Мова',
    cancel: 'Скасувати',
    dataTitle: 'Дані акаунта',
    exportData: 'Експортувати мої дані',
    exporting: 'Готуємо файл…',
    deleteAccount: 'Видалити акаунт',
    deleteAccountTitle: 'Видалити акаунт?',
    deleteAccountConfirm: 'Видалити акаунт',
    genericError: 'Щось пішло не так. Спробуйте ще раз.',
    signIn: 'Увійти',
    sessionEnded: 'Сеанс завершено. Увійдіть знову.',
    aboutTitle: 'Про застосунок',
    aboutVersion: 'Версія',
    aboutServerVersion: 'Версія сервера',
    aboutLicence: 'Ліцензія',
    aboutSource: 'Вихідний код',
    loading: 'Завантаження…',
    unavailable: 'Недоступно',
    opensInNewTab: 'відкривається в новій вкладці',
    openLink: 'Відкрити',
    privacyPolicy: 'Політика конфіденційності',
    termsOfUse: 'Умови користування',
    legalLinks: 'Правова інформація',
  },
}

export function resolveLabels(overrides?: Partial<Labels>): Labels {
  return { ...defaultLabels, ...overrides }
}
