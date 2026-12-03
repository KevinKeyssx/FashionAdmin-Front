import type { User } from '$lib/types/user';

const STORAGE_KEY: string = 'fashion_glow_admin_user';

const getStoredUser = (): User | null => {
	if ( typeof window === 'undefined' ) {
		return null;
	}

	try {
		const raw: string | null = localStorage.getItem( STORAGE_KEY );
		return raw ? JSON.parse( raw ) : null;
	} catch {
		return null;
	}
};

export interface AuthStore {
	user            : User | null;
	isAuthenticated : boolean;
	isLoading       : boolean;
	setUser         : ( u: User | null ) => void;
	clear           : () => void;
}

const createAuthStore = (): AuthStore => {
	let user = $state<User | null>( getStoredUser() );
	let isLoading = $state<boolean>( false );

	return {
		get user(): User | null { return user; },
		get isAuthenticated(): boolean {
			const role: string | undefined = user?.role?.toUpperCase();
			return user !== null && ( role === 'ADMIN' || role === 'SUPER_ADMIN' ) && user.isActive !== false;
		},
		get isLoading(): boolean { return isLoading; },
		setUser : ( u: User | null ): void => {
			user = u;
			if ( typeof window !== 'undefined' ) {
				if ( u ) {
					localStorage.setItem( STORAGE_KEY, JSON.stringify( u ) );
				} else {
					localStorage.removeItem( STORAGE_KEY );
				}
			}
		},
		clear : (): void => {
			user = null;
			if ( typeof window !== 'undefined' ) {
				localStorage.removeItem( STORAGE_KEY );
			}
		},
	};
};

export const authStore: AuthStore = createAuthStore();
