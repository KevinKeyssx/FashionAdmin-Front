const THEME_KEY = 'fg-admin-theme';

export type Theme = 'light' | 'dark';

export interface ThemeStore {
	current : Theme;
	isDark  : boolean;
	init    : () => void;
	toggle  : () => void;
	set     : ( t: Theme ) => void;
}

const createThemeStore = (): ThemeStore => {
	const getInitialTheme = (): Theme => {
		if ( typeof window === 'undefined' ) return 'light';
		const stored: string | null = localStorage.getItem( THEME_KEY );
		if ( stored === 'dark' || stored === 'light' ) return stored;
		return window.matchMedia( '(prefers-color-scheme: dark)' ).matches ? 'dark' : 'light';
	};

	let theme = $state<Theme>( 'light' );

	const applyTheme = ( t: Theme ): void => {
		if ( typeof document === 'undefined' ) return;
		document.documentElement.classList.toggle( 'dark', t === 'dark' );
	};

	const init = (): void => {
		theme = getInitialTheme();
		applyTheme( theme );
	};

	const toggle = (): void => {
		theme = theme === 'light' ? 'dark' : 'light';
		localStorage.setItem( THEME_KEY, theme );
		applyTheme( theme );
	};

	const set = ( t: Theme ): void => {
		theme = t;
		localStorage.setItem( THEME_KEY, theme );
		applyTheme( theme );
	};

	return {
		get current(): Theme { return theme; },
		get isDark(): boolean { return theme === 'dark'; },
		init,
		toggle,
		set,
	};
};

export const themeStore: ThemeStore = createThemeStore();
