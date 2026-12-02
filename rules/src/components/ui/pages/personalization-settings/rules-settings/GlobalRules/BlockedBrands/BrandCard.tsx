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
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { computeBrandOptions } from '@/store/personalization-settings-brand-rules/action';
import { SmallBrandImageMediaContainer } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/styles/SeedBrandSelector.style';
import { DeleteButton, ProductImageMediaContainer, StyledCard } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/styles/BrandCard.style';

const BrandCard: React.FC<
    {
        brandId: string;
        onBrandChange: (_brandId: string) => void;
        onBrandDelete: (_index?: number) => void;
    }
> = (
    {
        brandId,
        onBrandChange,
        onBrandDelete,
    }
) => {
        const { translations } = useTranslation();
        const brandLookupResults = getWindowItem('personalizationBrandLookupResults');
        const brandRules = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState.brandRules);
        const [searchTerm, setSearchTerm] = useState<string>('');

        const options = computeBrandOptions(brandLookupResults, brandRules, 'blocked');

        // If brand is not in lookup results, fallback to options
        let brand = brandLookupResults?.find(b => b.name === brandId);

        if (!brand) {
            const optionBrand = options.find(o => o.id === brandId);

            if (optionBrand) {
                brand = {
                    name: optionBrand.label,
                    imageLink: '',
                    numProducts: 0
                };
            }
        }

        return (
            <Box>
                <Box sx={{ background: theme.palette.athos.custom04, position: 'relative' }}>
                    <StyledCard sx={{ position: 'relative', p: '8px' }}>
                        <DeleteButton onClick={() => onBrandDelete()}>
                            <Icons.DeleteOutline sx={{ color: theme.palette.error.main }} fontSize='small' />
                        </DeleteButton>
                        <Tooltip
                            placement='right'
                            title={
                                brand?.name
                                    ? <Typography sx={{ fontSize: '12px' }}>
                                        {brand?.name || ''}
                                    </Typography>
                                    : null
                            }
                        >
                            <ProductImageMediaContainer>
                                <CardMedia
                                    src={brand ? (brand.imageLink || Noimage.src) : PlaceholderCard.src}
                                    alt={brand?.name}
                                    sx={{ width: '50px', height: '50px' }}
                                />
                            </ProductImageMediaContainer>
                        </Tooltip>
                        <Tooltip
                            placement='top'
                            title={
                                brand?.name
                                    ? <Typography sx={{ fontSize: '12px' }}>
                                        {brand?.name}
                                    </Typography>
                                    : null
                            }
                        >
                            <Box sx={{ width: '100%' }}>
                                <Autocomplete
                                    noOptionsText={translations.personalizationSettings!.noProductsFoundLabel}
                                    options={options}
                                    isOptionEqualToValue={(option, val) => option.id === val.id}
                                    renderOption={(renderProps, field) => {
                                        const brand = brandLookupResults?.find(f => f.name === field.id);
                                        const props = renderProps as React.HTMLAttributes<HTMLDivElement>;
                                        return (
                                            <Box {...props} key={field.id}>
                                                <Box sx={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                                    <SmallBrandImageMediaContainer>
                                                        <CardMedia
                                                            src={brand?.imageLink || Noimage.src}
                                                            alt={brand?.name}
                                                        />
                                                    </SmallBrandImageMediaContainer>
                                                    <Typography sx={{ fontSize: '14px', wordWrap: 'break-word' }}>{field.label}</Typography>
                                                </Box>
                                            </Box>
                                        );
                                    }
                                    }

                                    onChange={(_, value) => {
                                        onBrandChange((value as { label: string, id: string })?.id ?? '');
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
                                    onBlur={() => setSearchTerm('')}
                                    value={searchTerm
                                        ? { label: searchTerm, id: searchTerm }
                                        : brand?.name
                                            ? { label: brand?.name ?? '', id: brand?.name ?? '' }
                                            : null
                                    }
                                    sx={{ width: '100%' }}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            fullWidth
                                            size='small'
                                            value={searchTerm}
                                            name='seed-brand-selector'
                                            variant='outlined'
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            placeholder={translations.personalizationSettings!.formSeedBrandSearchBoxPlaceholder}
                                        />
                                    )}
                                />
                            </Box>
                        </Tooltip>
                    </StyledCard>
                </Box>
            </Box>
        );
    };

export default BrandCard;
