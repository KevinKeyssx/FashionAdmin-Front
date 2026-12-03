export type ColorFamily =
	| 'BLACK'
	| 'WHITE'
	| 'GRAY'
	| 'BEIGE'
	| 'BROWN'
	| 'BLUE'
	| 'GREEN'
	| 'RED'
	| 'PINK'
	| 'PURPLE'
	| 'YELLOW'
	| 'ORANGE'
	| 'GOLD'
	| 'SILVER'
	| 'MULTICOLOR'
	| 'TRANSPARENT';

export const COLOR_FAMILY_OPTIONS: Array<{ value: ColorFamily; label: string; sampleHex: string }> = [
	{ value: 'BLACK',       label: 'Negro',        sampleHex: '#18181B' },
	{ value: 'WHITE',       label: 'Blanco',       sampleHex: '#FAFAFA' },
	{ value: 'GRAY',        label: 'Gris',         sampleHex: '#71717A' },
	{ value: 'BEIGE',       label: 'Beige',        sampleHex: '#D6C7B2' },
	{ value: 'BROWN',       label: 'Marrón',       sampleHex: '#78350F' },
	{ value: 'BLUE',        label: 'Azul',         sampleHex: '#2563EB' },
	{ value: 'GREEN',       label: 'Verde',        sampleHex: '#16A34A' },
	{ value: 'RED',         label: 'Rojo',         sampleHex: '#DC2626' },
	{ value: 'PINK',        label: 'Rosado',       sampleHex: '#EC4899' },
	{ value: 'PURPLE',      label: 'Morado',       sampleHex: '#9333EA' },
	{ value: 'YELLOW',      label: 'Amarillo',     sampleHex: '#EAB308' },
	{ value: 'ORANGE',      label: 'Naranja',      sampleHex: '#F97316' },
	{ value: 'GOLD',        label: 'Dorado',       sampleHex: '#D4AF37' },
	{ value: 'SILVER',      label: 'Plateado',     sampleHex: '#CBD5E1' },
	{ value: 'MULTICOLOR',  label: 'Multicolor',   sampleHex: '#F472B6' },
	{ value: 'TRANSPARENT', label: 'Transparente', sampleHex: '#E4E4E7' },
];

export const COLOR_FAMILY_LABELS: Record<ColorFamily, string> = {
	BLACK       : 'Negro',
	WHITE       : 'Blanco',
	GRAY        : 'Gris',
	BEIGE       : 'Beige',
	BROWN       : 'Marrón',
	BLUE        : 'Azul',
	GREEN       : 'Verde',
	RED         : 'Rojo',
	PINK        : 'Rosado',
	PURPLE      : 'Morado',
	YELLOW      : 'Amarillo',
	ORANGE      : 'Naranja',
	GOLD        : 'Dorado',
	SILVER      : 'Plateado',
	MULTICOLOR  : 'Multicolor',
	TRANSPARENT : 'Transparente',
};

export interface ColorItem {
	id          : string;
	name        : string;
	colorFamily : ColorFamily;
	hex         : string;
	isActive    : boolean;
	createdAt   : string;
	updatedAt   : string;
	_count      : {
		variants : number;
	};
}

export interface ColorFilterState {
	query?      : string;
	status      : 'ALL' | 'ACTIVE' | 'INACTIVE';
	colorFamily : ColorFamily | 'ALL';
	sort        : 'nombre-asc' | 'nombre-desc' | 'variantes-desc';
}

export interface CreateColorDto {
	name        : string;
	colorFamily : ColorFamily;
	hex         : string;
	isActive?   : boolean;
}

export interface UpdateColorDto {
	name?        : string;
	colorFamily? : ColorFamily;
	hex?         : string;
	isActive?    : boolean;
}
