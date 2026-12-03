export interface NavItem {
	label : string;
	href  : string;
	icon  : string;
}

export const NAV_ITEMS: NavItem[] = [
	{
		label : 'Dashboard',
		href  : '/dashboard',
		icon  : 'LayoutDashboard',
	},
	{
		label : 'Productos',
		href  : '/products',
		icon  : 'Package',
	},
	{
		label : 'Categorías',
		href  : '/categories',
		icon  : 'FolderTree',
	},
	{
		label : 'Marcas',
		href  : '/brands',
		icon  : 'Tag',
	},
	{
		label : 'Colores',
		href  : '/colors',
		icon  : 'Palette',
	},
	{
		label : 'Atributos',
		href  : '/attributes',
		icon  : 'Sliders',
	},
	{
		label : 'Usuarios',
		href  : '/users',
		icon  : 'Users',
	},
	{
		label : 'Seed Data',
		href  : '/seed',
		icon  : 'Database',
	},
];
