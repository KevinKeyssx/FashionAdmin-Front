export interface SizeSubcategorySummary {
	id        : string;
	name      : string;
	slug      : string;
	sortOrder : number | null;
	isActive  : boolean;
}

export interface SizeItem {
	id            : string;
	name          : string;
	sortOrder     : number;
	isActive      : boolean;
	createdAt     : string;
	updatedAt     : string;
	subcategories : SizeSubcategorySummary[];
	_count        : {
		variants      : number;
		subcategories : number;
	};
}

export interface SizeFilterState {
	query?         : string;
	status         : 'ALL' | 'ACTIVE' | 'INACTIVE';
	subcategoryId? : string;
	sort           : 'orden-asc' | 'nombre-asc' | 'nombre-desc' | 'variantes-desc';
}

export interface CreateSizeDto {
	name      : string;
	sortOrder : number;
	isActive? : boolean;
}

export interface UpdateSizeDto {
	name?      : string;
	sortOrder? : number;
	isActive?  : boolean;
}
