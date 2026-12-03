export interface SubcategorySizeSummary {
	id        : string;
	name      : string;
	sortOrder : number;
	isActive  : boolean;
}

export interface SubcategorySizeRelation {
	size : SubcategorySizeSummary;
}

export interface Subcategory {
	id         : string;
	categoryId : string;
	name       : string;
	slug       : string;
	sortOrder? : number | null;
	isActive   : boolean;
	createdAt  : string;
	updatedAt  : string;
	sizes?     : SubcategorySizeRelation[];
	_count?    : {
		products : number;
		sizes?   : number;
	};
}

export interface SubcategoryWithRelations extends Subcategory {
	category? : {
		id       : string;
		name     : string;
		slug     : string;
		isActive : boolean;
	};
	_count : {
		products : number;
		sizes?   : number;
	};
}

export interface Category {
	id            : string;
	name          : string;
	slug          : string;
	isActive      : boolean;
	createdAt     : string;
	updatedAt     : string;
	subcategories : Subcategory[];
	_count?       : {
		subcategories : number;
	};
}

export interface CategoryWithCounts extends Category {
	subcategories : ( Subcategory & {
		_count? : {
			products : number;
		};
	} )[];
	_count : {
		subcategories : number;
	};
}

export interface CategoryFilterState {
	query?           : string;
	status           : 'ALL' | 'ACTIVE' | 'INACTIVE';
	hasSubcategories : 'ALL' | 'WITH' | 'WITHOUT';
	sort             : string;
}

export interface SubcategoryFilterState {
	query?      : string;
	categoryId? : string;
	status      : 'ALL' | 'ACTIVE' | 'INACTIVE';
	sort        : string;
}

export interface CreateCategoryDto {
	name      : string;
	slug      : string;
	isActive? : boolean;
}

export interface UpdateCategoryDto {
	name?     : string;
	slug?     : string;
	isActive? : boolean;
}

export interface CreateSubcategoryDto {
	categoryId : string;
	name       : string;
	slug       : string;
	sortOrder? : number | null;
	sizeIds?   : string[];
	isActive?  : boolean;
}

export interface UpdateSubcategoryDto {
	categoryId? : string;
	name?       : string;
	slug?       : string;
	sortOrder?  : number | null;
	sizeIds?    : string[];
	isActive?   : boolean;
}
