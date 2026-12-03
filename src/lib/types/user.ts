export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'CUSTOMER';

export interface User {
	id        : string;
	email     : string;
	name      : string;
	avatarUrl : string | null;
	role      : UserRole;
	isActive  : boolean;
	createdAt : string;
	updatedAt : string;
}

export interface LoginAdminResponse {
	authorized : boolean;
	user       : User;
}

export interface UserFilterState {
	query  : string;
	status : 'ALL' | 'ACTIVE' | 'INACTIVE';
	role   : 'ALL' | 'SUPER_ADMIN' | 'ADMIN' | 'CUSTOMER';
	sort   : 'recientes' | 'nombre-asc' | 'nombre-desc';
}

export interface CreateUserDto {
	name       : string;
	email      : string;
	avatarUrl? : string | null;
	role?      : UserRole;
	isActive?  : boolean;
}

export interface UpdateUserDto {
	name?      : string;
	avatarUrl? : string | null;
	role?      : UserRole;
	isActive?  : boolean;
}
