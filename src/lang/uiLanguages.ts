export const UI_LANGUAGES = [
    { value: 'cn', label: '简体中文' },
    { value: 'en', label: 'English' },
    { value: 'ko', label: '한국어' },
]

/** The offered UI language for a device language tag such as `zh-CN` or `ko-KR`, or English. */
export function uiLanguageFor(locale: string): string {
    const normalized = locale.trim().toLowerCase()
    const [primary, ...subtags] = normalized.split('-')
    if (primary === 'cn') return 'cn'
    if (primary === 'zh') {
        const isTraditional = subtags.some((tag) => ['hant', 'tw', 'hk', 'mo'].includes(tag))
        return isTraditional ? 'en' : 'cn'
    }
    return UI_LANGUAGES.find((option) => option.value === primary)?.value ?? 'en'
}
