export interface Brand {
	id          : string;
	name        : string;
	slug        : string;
	description : string | null;
	isActive    : boolean;
	createdAt   : string;
	updatedAt   : string;
}

export interface BrandWithCounts extends Brand {
	_count? : {
		products : number;
	};
}

export interface BrandFilterState {
	query  : string;
	status : 'ALL' | 'ACTIVE' | 'INACTIVE';
	sort   : 'nombre-asc' | 'nombre-desc' | 'recientes' | 'productos-desc';
}

export interface CreateBrandDto {
	name         : string;
	slug         : string;
	description? : string;
	isActive?    : boolean;
}

export interface UpdateBrandDto extends Partial<CreateBrandDto> {}
