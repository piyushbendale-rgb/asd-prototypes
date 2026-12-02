import theme from '@/components/theme';
import React, { useState } from 'react';
import { CSS } from '@dnd-kit/utilities';
import { useSortable } from '@dnd-kit/sortable';
import Noimage from '@/assets/images/no-image.png';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import PlaceholderCard from '@/assets/images/placeholder-card.png';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { CategoryRule } from '@/models/PersonalizationSettingsCategoryRules';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { computeCategoryOptions } from '@/store/personalization-settings-category-rules/action';;
import { MinMaxBox, Container, DeleteButton, DragIndicator, MediaContainer, ImageMediaContainer, Card } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/styles/CategoryCard.style';

const BoostedCategoryCard: React.FC<
    {
        category: CategoryRule['boosted'][0];
        onCategoryChange: (_category: CategoryRule['boosted'][0]) => void;
        onCategoryDelete: (_index?: number) => void;
        selectedCategories: CategoryRule['boosted'];
        sortableId: string;
    }
> = (
    {
        category,
        onCategoryChange,
        onCategoryDelete,
        selectedCategories,
        sortableId
    }
) => {
        const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
            id: sortableId,
            transition: {
                duration: 500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            },
            animateLayoutChanges: () => false,
        });
        const { translations } = useTranslation();
        const [searchTerm, setSearchTerm] = useState<string>('');
        const categories = getWindowItem('personalizationCategories');
        let categoryObj = categories?.find(c => c.categoryId === category.id);
        const { categoryRules } = useAppSelector((state: RootState) => state.personalizationSettingsCategoryRulesState);

        const options = computeCategoryOptions(categories, categoryRules);

        if (!categoryObj) {
            const optionCategory = options.find(o => o.id === (category as { id: string }).id);

            if (optionCategory) {
                categoryObj = {
                    categoryId: optionCategory?.id ?? '',
                    name: optionCategory?.label ?? '',
                    displayName: optionCategory?.label ?? '',
                    imageLink: '',
                    pageLink: '',
                    numProducts: 0,
                };
            }
        }

        return (
            <Box
                ref={setNodeRef}
                style={{ transform: CSS.Transform.toString(transform), transition }}
                {...attributes}
            >
                <Container>
                    <Card>
                        {selectedCategories.length > 1 &&
                            <DragIndicator {...listeners}>
                                <Icons.DragIndicator />
                            </DragIndicator>
                        }
                        <DeleteButton onClick={() => onCategoryDelete()}>
                            <Icons.DeleteOutline sx={{ color: theme.palette.error.main }} />
                        </DeleteButton>
                        <Tooltip
                            placement='right'
                            title={
                                categoryObj?.categoryId
                                    ? <>
                                        <Typography sx={{ fontSize: '12px' }}>
                                            #{categoryObj?.categoryId || ''}
                                        </Typography>
                                        <Typography sx={{ fontSize: '12px' }}>
                                            {categoryObj?.displayName || ''}
                                        </Typography>
                                    </>
                                    : null
                            }
                        >
                            <MediaContainer>
                                <CardMedia
                                    src={categoryObj ? (categoryObj.imageLink || Noimage.src) : PlaceholderCard.src}
                                    alt={categoryObj?.name}
                                    sx={{ width: '50px', height: '50px' }}
                                />
                            </MediaContainer>
                        </Tooltip>
                        <Autocomplete
                            noOptionsText={translations.personalizationSettings!.noCategoriesFoundLabell}
                            isOptionEqualToValue={(option) => option.id === category.id}
                            options={options}
                            renderOption={(renderProps, field) => {
                                const c = categories?.find((f) => f.categoryId === field.id);
                                const props = renderProps as React.HTMLAttributes<HTMLDivElement>;
                                return (
                                    <Box component='li' {...props} key={field.id}>
                                        <ImageMediaContainer>
                                            <Box>
                                                <CardMedia src={c?.imageLink || Noimage.src} alt={field.label} />
                                            </Box>
                                            <Typography>{field.label}</Typography>
                                        </ImageMediaContainer>
                                    </Box>
                                );
                            }
                            }
                            onChange={(_, value) => {
                                onCategoryChange({
                                    id: (value as { label: string, id: string })?.id ?? '',
                                    min: 1,
                                    max: 1
                                });
                                setSearchTerm('');

                            }}
                            slotProps={{
                                popper: {
                                    sx: {
                                        width: '400px',
                                        minWidth: '350px'
                                    },
                                    placement: 'bottom-start'
                                }
                            }}
                            value={searchTerm
                                ? { label: searchTerm, id: searchTerm }
                                : categoryObj
                                    ? { label: categoryObj?.name ?? '', id: categoryObj?.categoryId ?? '' }
                                    : null
                            }
                            onBlur={() => setSearchTerm('')}
                            sx={{ width: '100%' }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    fullWidth
                                    size='small'
                                    value={searchTerm}
                                    name='seed-category-selector'
                                    variant='outlined'
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={translations.personalizationSettings!.formSeedCategorySearchBoxPlaceholder}
                                />
                            )}
                        />
                        <MinMaxBox>
                            <FormControl>
                                <label htmlFor={'min'}>
                                    {translations.personalizationSettings!.crossSellRulesCategoryDialogMinLabel}
                                    <Tooltip
                                        placement='right'
                                        title={translations.personalizationSettings!.crossSellRulesCategoryDialogMinTooltip}
                                    >
                                        <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                                    </Tooltip>
                                </label>
                                <StandardSelect
                                    size="small"
                                    displayEmpty
                                    name='min'
                                    fullWidth
                                    variant="outlined"
                                    value={category.min}
                                    onChange={async (event: any) => {
                                        onCategoryChange({
                                            ...category,
                                            min: event.target.value,
                                        });
                                    }}
                                >
                                    {Array.from({ length: 11 }).map((_, index) => (
                                        <MenuItem key={index} value={index}>
                                            {index}
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </FormControl>
                            <FormControl>
                                <label htmlFor={'max'}>
                                    {translations.personalizationSettings!.crossSellRulesCategoryDialogMaxLabel}
                                    <Tooltip
                                        placement='right'
                                        title={translations.personalizationSettings!.crossSellRulesCategoryDialogMaxTooltip}
                                    >
                                        <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                                    </Tooltip>
                                </label>
                                <StandardSelect
                                    size="small"
                                    displayEmpty
                                    name='max'
                                    fullWidth
                                    variant="outlined"
                                    value={category.max}
                                    onChange={async (event: any) => {
                                        onCategoryChange({
                                            ...category,
                                            max: event.target.value,
                                        });
                                    }}
                                >
                                    {Array.from({ length: 10 }).map((_, index) => (
                                        <MenuItem key={index + 1} value={index + 1}>
                                            {index + 1}
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </FormControl>
                        </MinMaxBox>
                    </Card>
                </Container>
            </Box>
        );
    };

export default BoostedCategoryCard;
