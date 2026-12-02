import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Autocomplete as MuiAutocomplete, AutocompleteProps } from '@mui/material';
import { Loader } from '@/components/ui/common/elements/input/Autocomplete/styles/Index';
import VirtualizedList from '@/components/ui/common/elements/input/Autocomplete/VirtualizedList';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';

const Autocomplete: React.FC<
    AutocompleteProps<
        { label: string, id: string | number, otherValue?: string },
        boolean,
        boolean,
        boolean
    > & { isLoading?: boolean, disableVirtualization?: boolean }
> = (
    {
        renderInput: externalRenderInput,
        isLoading = false,
        disableVirtualization = false,
        ...rest
    }
) => {
        const finalRenderInput = externalRenderInput || ((params) => <div {...params} />);
        return (
            <>
                <MuiAutocomplete
                    sx={isLoading ? { opacity: 0.5, position: 'relative' } : {}}
                    popupIcon={<ExpandMoreIcon />}
                    renderInput={finalRenderInput}
                    ListboxComponent={disableVirtualization ? undefined : VirtualizedList}
                    {...rest}
                />
                {isLoading && <Loader><CircularProgress /></Loader>}
            </>
        );
    };

export default Autocomplete;
