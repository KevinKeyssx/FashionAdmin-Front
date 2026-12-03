export interface AttributeOption {
	id           : string;
	attributeId  : string;
	displayValue : string;
	filterSlug   : string;
	isActive     : boolean;
	createdAt    : string;
	updatedAt    : string;
	definition?  : {
		id           : string;
		name         : string;
		slug         : string;
		isFilterable : boolean;
		isActive     : boolean;
	};
	_count?      : {
		productAttributes : number;
	};
}

export interface AttributeDefinition {
	id           : string;
	name         : string;
	slug         : string;
	isFilterable : boolean;
	isActive     : boolean;
	createdAt    : string;
	updatedAt    : string;
	options?     : AttributeOption[];
	_count?      : {
		options : number;
	};
}

export interface CreateAttributeDefinitionPayload {
	name          : string;
	slug          : string;
	isFilterable? : boolean;
	isActive?     : boolean;
}

export interface UpdateAttributeDefinitionPayload {
	name?         : string;
	slug?         : string;
	isFilterable? : boolean;
	isActive?     : boolean;
}

export interface FilterAttributeDefinitionsParams {
	query?        : string;
	status?       : 'ALL' | 'ACTIVE' | 'INACTIVE';
	isFilterable? : 'ALL' | 'TRUE' | 'FALSE';
	sort?         : string;
}

export interface CreateAttributeOptionPayload {
	attributeId  : string;
	displayValue : string;
	filterSlug   : string;
	isActive?    : boolean;
}

export interface UpdateAttributeOptionPayload {
	attributeId?  : string;
	displayValue? : string;
	filterSlug?   : string;
	isActive?     : boolean;
}

export interface FilterAttributeOptionsParams {
	query?       : string;
	attributeId? : string;
	status?      : 'ALL' | 'ACTIVE' | 'INACTIVE';
	sort?        : string;
}
