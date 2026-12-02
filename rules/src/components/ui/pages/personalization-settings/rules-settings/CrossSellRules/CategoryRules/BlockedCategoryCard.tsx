import theme from '@/components/theme';
import React, { useState } from 'react';
import Noimage from '@/assets/images/no-image.png';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import PlaceholderCard from '@/assets/images/placeholder-card.png';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { CategoryRule } from '@/models/PersonalizationSettingsCategoryRules';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { computeCategoryOptions } from '@/store/personalization-settings-category-rules/action';
import { Container, DeleteButton, MediaContainer, ImageMediaContainer, Card } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/styles/CategoryCard.style';

const BlockedCategoryCard: React.FC<
    {
        category: CategoryRule['blocked'][0];
        onCategoryChange: (_category: CategoryRule['blocked'][0]) => void;
        onCategoryDelete: (_index?: number) => void;
    }
> = (
    {
        category,
        onCategoryChange,
        onCategoryDelete,
    }
) => {
        const { translations } = useTranslation();
        const [searchTerm, setSearchTerm] = useState<string>('');
        const categories = getWindowItem('personalizationCategories');
        let categoryObj = categories?.find(c => c.categoryId === category);
        const { categoryRules } = useAppSelector((state: RootState) => state.personalizationSettingsCategoryRulesState);

        const options = computeCategoryOptions(categories, categoryRules);

        if (!categoryObj) {
            const optionCategory = options.find(o => o.id === category);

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
            <Container>
                <Card>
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
                        <MediaContainer sx={{ mb: '36px' }}>
                            <CardMedia
                                src={categoryObj ? (categoryObj.imageLink || Noimage.src) : PlaceholderCard.src}
                                alt={categoryObj?.name}
                                sx={{ width: '50px', height: '50px' }}
                            />
                        </MediaContainer>
                    </Tooltip>
                    <Autocomplete
                        noOptionsText={translations.personalizationSettings!.noCategoriesFoundLabell}
                        isOptionEqualToValue={(option) => option.id === category}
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
                            onCategoryChange((value as { label: string, id: string })?.id ?? '');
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
                </Card>
            </Container>
        );
    };

export default BlockedCategoryCard;
