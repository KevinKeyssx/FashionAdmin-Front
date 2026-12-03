import type { Gender } from './product';
import type { ColorFamily } from './color';

export type ProductStatusFilter = 'ALL' | 'ACTIVE' | 'INACTIVE';

export interface ProductFilterState {
	query?           : string;
	status           : ProductStatusFilter;
	genders          : Gender[];
	categorySlug?    : string;
	subcategorySlug? : string;
	brandSlugs       : string[];
	colorFamilies    : ColorFamily[];
	attributes       : Record<string, string[]>;
	priceMin?        : number;
	priceMax?        : number;
	onlyOnSale       : boolean;
	onlyInStock      : boolean;
	sort             : string;
	page             : number;
	pageSize         : number;
}
