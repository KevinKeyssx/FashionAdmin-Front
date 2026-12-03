import type { ColorFamily } from './color';

export type Gender = 'HOMBRE' | 'MUJER' | 'UNISEX';

export interface VariantSizeSummary {
	id        : string;
	name      : string;
	sortOrder : number;
}

export interface VariantColorSummary {
	id          : string;
	name        : string;
	colorFamily : ColorFamily;
	hex         : string;
}

export interface VariantImageResponse {
	id        : string;
	url       : string;
	altText   : string | null;
	position  : number;
	isPrimary : boolean;
}

export interface ProductImagePoolItem {
	id        : string;
	productId : string | null;
	url       : string;
	altText   : string | null;
	createdAt : string;
	updatedAt : string;
}

export type ProductImage = ProductImagePoolItem;

export interface ProductVariantWithImages {
	id            : string;
	productId?    : string;
	sku           : string;
	size          : VariantSizeSummary;
	color         : VariantColorSummary;
	stock         : number;
	price         : number | null;
	discountPrice : number | null;
	createdAt?    : string;
	updatedAt?    : string;
	primaryImage  : VariantImageResponse | null;
	images        : VariantImageResponse[];
}

export type ProductVariant = ProductVariantWithImages;

export interface ProductBrandSummary {
	id   : string;
	name : string;
	slug : string;
}

export interface ProductCategorySummary {
	id   : string;
	name : string;
}

export interface ProductSubcategorySummary {
	id          : string;
	name        : string;
	categoryId? : string;
}

export interface ProductAttributeDefinitionSummary {
	id            : string;
	name          : string;
	slug          : string;
	isFilterable? : boolean;
}

export interface ProductAttributeOptionSummary {
	id           : string;
	attributeId? : string;
	displayValue : string;
	filterSlug   : string;
}

export interface ProductAttributeWithDetails {
	definition : ProductAttributeDefinitionSummary | null;
	option     : ProductAttributeOptionSummary | null;
}

export interface ProductWithRelations {
	id                : string;
	subcategoryId?    : string;
	brandId?          : string;
	name              : string;
	slug              : string;
	description       : string;
	gender            : Gender;
	basePrice         : number;
	discountPrice     : number | null;
	minEffectivePrice : number;
	searchKeywords    : string[];
	isFeatured        : boolean;
	isActive          : boolean;
	createdAt         : string;
	updatedAt?        : string;
	brand             : ProductBrandSummary;
	subcategory       : ProductSubcategorySummary | null;
	category          : ProductCategorySummary | null;
	variants          : ProductVariantWithImages[];
	images?           : ProductImagePoolItem[];
	attributes?       : ProductAttributeWithDetails[];
}

export interface PaginatedProductsResponse {
	items?       : ProductWithRelations[];
	products     : ProductWithRelations[];
	total?       : number;
	totalCount   : number;
	totalPages   : number;
	page         : number;
	pageSize     : number;
	hasNextPage? : boolean;
	hasPrevPage? : boolean;
}

export interface VariantImagesPayload {
	variantId    : string;
	primaryImage : VariantImageResponse | null;
	images       : VariantImageResponse[];
}

export interface RemoveProductImageResult {
	deleted : boolean;
	imageId : string;
}

export interface DeleteVariantResult {
	deleted   : boolean;
	variantId : string;
}

export interface DeleteAllVariantsResult {
	productId            : string;
	deletedVariantsCount : number;
	deletedImagesCount   : number;
}
