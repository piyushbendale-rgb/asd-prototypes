import { ErrorMessage } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { FormControl, Wrapper } from '@/components/ui/pages/data-configurations/core-mappings/styles/FieldSelector.style';

const FieldSelector: React.FC<
    {
        id: string;
        label: string | React.ReactNode;
        tooltipContent: string;
        options: { label: string, id: string }[];
        placeholder: string;
        value: { label: string, id: string } | null;
        error: boolean;
        handleChange: (_fieldName: string) => void;
        customMappingValue: string;
        customMappingError: boolean;
        handleCustomMappingChange: (_customMappingValue: string) => void;
    }
> = (
    {
        id,
        label,
        tooltipContent,
        options,
        placeholder,
        value,
        error,
        handleChange,
        customMappingValue,
        customMappingError,
        handleCustomMappingChange
    }
) => {
        //TODO: Nethaji to refactor autocomplete component only once.
        return (
            <FormControl>
                <label htmlFor={id}>
                    {label}
                    <Tooltip
                        placement='right'
                        title={tooltipContent}
                    >
                        <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                    </Tooltip>
                </label>

                {value?.id === 'custom' ?
                    <Wrapper>
                        <Autocomplete
                            id={`${id}.value`}
                            options={options}
                            value={value}
                            onChange={(_, value: any) => {
                                handleChange(value?.id ?? '');
                            }}
                            isOptionEqualToValue={(option, value) => {
                                return option.label === value.label && option.id === value.id;
                            }}
                            slotProps={{
                                popper: {
                                    sx: {
                                        zIndex: 9,
                                    },
                                },
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    name={`${id}.value`}
                                    size='small'
                                    variant='outlined'
                                    placeholder={placeholder}
                                    error={error}
                                    helperText={<ErrorMessage name={`${id}.value`} />}
                                />
                            )}
                        />
                        <TextField
                            id={`${id}.custom`}
                            size='small'
                            name={`${id}.custom`}
                            variant='outlined'
                            value={customMappingValue}
                            onChange={(e) => handleCustomMappingChange(e.target.value)}
                            error={customMappingError}
                            helperText={<ErrorMessage name={`${id}.custom`} />}
                        />
                    </Wrapper>
                    : <Autocomplete
                        id={`${id}.value`}
                        options={options}
                        value={value}
                        onChange={(_, value: any) => {
                            handleChange(value?.id ?? '');
                        }}
                        isOptionEqualToValue={(option, value) => {
                            return option.label === value.label && option.id === value.id;
                        }}
                        slotProps={{
                            popper: {
                                sx: {
                                    zIndex: 9,
                                },
                            },
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                name={`${id}.value`}
                                size='small'
                                variant='outlined'
                                placeholder={placeholder}
                                error={error}
                                helperText={<ErrorMessage name={`${id}.value`} />}
                            />
                        )}
                    />
                }
            </FormControl>
        );
    };

export default FieldSelector;
