export interface SeedDetails {
	brands?               : number;
	categories?           : number;
	subcategories?        : number;
	attributeDefinitions? : number;
	attributeOptions?     : number;
	products?             : number;
	variants?             : number;
	images?               : number;
	productAttributes?    : number;
}

export interface SeedResult {
	success   : boolean;
	message   : string;
	timestamp : string;
	details?  : SeedDetails;
}

export type SeedActionType = 'populate' | 'clear' | 'reset';
