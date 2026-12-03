import type {
	ProductVariantWithImages,
	ProductImagePoolItem,
} from '$lib/types/product';
import type { ColorFamily } from '$lib/types/color';

export const MAX_PRODUCT_IMAGE_FILES: number = 20;
export const MAX_PRODUCT_IMAGE_SIZE_BYTES: number = 10 * 1024 * 1024;

export interface DraftPoolImage {
	tempId     : string;
	file       : File;
	previewUrl : string;
	altText    : string;
}

export interface StagedEditImage {
	localId    : string;
	file       : File;
	previewUrl : string;
	altText    : string;
}

export interface DraftVariantImageLink {
	tempId    : string;
	position  : number;
	isPrimary : boolean;
}

export interface DraftVariantItem {
	localId       : string;
	sku           : string;
	sizeId        : string;
	sizeName      : string;
	sortOrder     : number;
	colorId       : string;
	colorName     : string;
	colorFamily   : ColorFamily;
	colorHex      : string;
	stock         : number;
	price         : number | null;
	discountPrice : number | null;
	images        : DraftVariantImageLink[];
}

export interface SelectablePoolPhoto {
	key       : string;
	url       : string;
	altText   : string;
	isDraft   : boolean;
	fileName? : string;
}

export interface ColorGroupDraftBlock {
	colorId     : string;
	colorName   : string;
	colorFamily : ColorFamily;
	colorHex    : string;
	variants    : DraftVariantItem[];
	totalStock  : number;
}

export interface ColorGroupLiveBlock {
	colorId     : string;
	colorName   : string;
	colorFamily : ColorFamily;
	colorHex    : string;
	variants    : ProductVariantWithImages[];
	totalStock  : number;
}

const sanitizeSkuSegment = ( text: string, maxLen: number ): string => {
	const cleaned: string = text
		.toUpperCase()
		.normalize( 'NFD' )
		.replace( /[\u0300-\u036f]/g, '' )
		.replace( /[^A-Z0-9]/g, '' );

	return cleaned.slice( 0, maxLen ) || 'GEN';
};

export const buildVariantSku = (
	productName : string,
	colorName   : string,
	sizeName    : string
): string => {
	const namePart: string  = sanitizeSkuSegment( productName, 4 );
	const colorPart: string = sanitizeSkuSegment( colorName, 3 );
	const sizePart: string  = sanitizeSkuSegment( sizeName, 4 );
	const suffix: string    = Math.random().toString( 36 ).substring( 2, 5 ).toUpperCase();

	return `${ namePart }-${ colorPart }-${ sizePart }-${ suffix }`;
};

export const formatFileSize = ( bytes: number ): string => {
	if ( bytes < 1024 ) {
		return `${ bytes } B`;
	}

	const kb: number = bytes / 1024;
	if ( kb < 1024 ) {
		return `${ kb.toFixed( 0 ) } KB`;
	}

	return `${ ( kb / 1024 ).toFixed( 2 ) } MB`;
};

export const mapDraftPoolToSelectable = ( items: DraftPoolImage[] ): SelectablePoolPhoto[] => {
	return items.map( ( item: DraftPoolImage ): SelectablePoolPhoto => ({
		key      : item.tempId,
		url      : item.previewUrl,
		altText  : item.altText || item.file.name,
		isDraft  : true,
		fileName : item.file.name,
	}) );
};

export const mapLivePoolToSelectable = (
	items       : ProductImagePoolItem[],
	resolveFn   : ( url?: string | null, slug?: string | null ) => string,
	productSlug : string
): SelectablePoolPhoto[] => {
	return items.map( ( item: ProductImagePoolItem ): SelectablePoolPhoto => ({
		key      : item.id,
		url      : resolveFn( item.url, productSlug ),
		altText  : item.altText || 'Foto de producto',
		isDraft  : false,
		fileName : item.url,
	}) );
};

export const countLivePoolImageUsage = (
	imageId  : string,
	variants : ProductVariantWithImages[]
): number => {
	return variants.filter( ( variant: ProductVariantWithImages ): boolean => {
		return ( variant.images || [] ).some( ( img ): boolean => img.id === imageId );
	}).length;
};
