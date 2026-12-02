import { Field } from '@/models/Field';
import React, { useState } from 'react';
import { isEmpty } from '@/utils/object';
import { UserRole } from '@/enums/user-roles';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { addToSelectedFieldsAction, removeFromSelectedFieldsAction } from '@/store/search-preview/action';
import { useAppSelector, RootState, useAppDispatch, useTranslation, useFields, useUserOrgRoles } from '@/store';
import ToolbarFieldSkeleton from '@/components/ui/pages/search-preview/toolbar/content-drawer/fields/ToolbarFieldSkeleton';
import { ChipBox, ChipItem, Container } from '@/components/ui/pages/search-preview/toolbar/content-drawer/fields/styles/ToolbarContent.style';
import { topDisplayFieldNames, adminOnlyTopDisplayFieldNames } from '@/components/ui/pages/search-preview/toolbar/content-drawer/fields/constants';

const ToolbarContent = () => {
    const appDispatch = useAppDispatch();
    const orgLevelRoles = useUserOrgRoles();
    const { translations } = useTranslation();
    const { fields, fieldMapByKeyId, fieldMapByKeyName } = useFields();
    const { previewProducts, selectedFields, isLoading } = useAppSelector((state: RootState) => state.searchPreviewState);

    const topDisplayFields = [
        ...topDisplayFieldNames,
        ...([UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some(role => orgLevelRoles?.includes(role))
            ? adminOnlyTopDisplayFieldNames : [])
    ].map((name) => fieldMapByKeyId[fieldMapByKeyName[name]] ?? { name } as Field);

    const utilizedFields = fields.reduce<Field[]>((acc, key) => {
        const field = fieldMapByKeyId[key];
        const shouldInclude =
            (field.searchable ||
                field.displayed ||
                field.faceted ||
                field.comparable ||
                field.sorted ||
                field.highlighted) &&
            ![...topDisplayFieldNames, ...adminOnlyTopDisplayFieldNames].includes(field.name);

        if (shouldInclude) acc.push(field);
        return acc;
    }, []).sort((a, b) => a.name.localeCompare(b.name));

    const [inputValue, setInputValue] = useState<string>('');

    return (
        <ToolbarFieldSkeleton loading={isLoading && isEmpty(previewProducts)}>
            <Container>
                <Autocomplete
                    sx={{ mb: 1 }}
                    size="small"
                    options={[...topDisplayFields, ...utilizedFields] //Always keep top display fields above the other fields in sequence
                        .filter(option => !selectedFields[option.name])
                        .map(field => ({
                            label: `${field.displayName ? `${field.displayName} (${field.name})` : field.name}`,
                            id: field.name
                        }))}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            placeholder={translations.searchPreview!.fieldSearchFieldsLabel}
                            variant="outlined"
                        />
                    )}
                    value={null}
                    inputValue={inputValue}
                    onInputChange={(_, newInputValue) => setInputValue(newInputValue)}
                    onChange={(_, selectedField) => {
                        if (selectedField) {
                            const selected = selectedField as { label: string; id: string; };
                            appDispatch(addToSelectedFieldsAction(selected.id, selected.label));
                            setInputValue('');
                        }
                    }}
                />

                <ChipBox>
                    {React.Children.toArray(
                        Object.entries(selectedFields).map(([field, value]) => (
                            <ChipItem
                                label={value}
                                onDelete={() => appDispatch(removeFromSelectedFieldsAction(field))}
                                deleteIcon={<Icons.CloseOutlined />}
                            />
                        ))
                    )}
                </ChipBox>
            </Container>
        </ToolbarFieldSkeleton>
    );
};

export default ToolbarContent;
