import { AutocompletePopper } from '@/components/ui/application/website-selector/styles/PopperComponent.style';

const PopperComponent: React.FC<
	{
		anchorEl?: any;
		disablePortal?: boolean;
		open: boolean;
	}
> =
	(
		{
			...props
		}
	) => {
		const { disablePortal: _disablePortal, open: _open, anchorEl: _anchorEl, ...other } = props;
		return <AutocompletePopper {...other} />;
	};

export default PopperComponent;
