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
import { BrandRule } from '@/models/PersonalizationSettingsBrandRules';
import TextField from '@/components/ui/common/elements/input/TextField';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { computeBrandOptions } from '@/store/personalization-settings-brand-rules/action';
import { MinMaxBox, Container, DeleteButton, DragIndicator, MediaContainer, ImageMediaContainer, Card } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/styles/BrandCard.style';

const BrandCard: React.FC<
    {
        brand: BrandRule['boosted'][0];
        onBrandChange: (_brand: BrandRule['boosted'][0]) => void;
        onBrandDelete: (_index?: number) => void;
        selectedBrands: BrandRule['boosted'];
        sortableId: string;
    }
> = (
    {
        brand,
        onBrandChange,
        onBrandDelete,
        selectedBrands,
        sortableId
    }
) => {
        const brandRules = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState.brandRules);
        const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
            id: sortableId,
            transition: {
                duration: 500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            },
            animateLayoutChanges: () => false,
        });
        const { translations } = useTranslation();
        const brandLookupResults = getWindowItem('personalizationBrandLookupResults');
        const [searchTerm, setSearchTerm] = useState<string>('');

        const brandObj = brandLookupResults?.find(b => b.name === brand.id);

        return (
            <Box
                ref={setNodeRef}
                style={{ transform: CSS.Transform.toString(transform), transition, }}
                {...attributes}
            >
                <Container>
                    <Card>
                        {selectedBrands.length > 1 &&
                            <DragIndicator {...listeners}>
                                <Icons.DragIndicator />
                            </DragIndicator>
                        }
                        <DeleteButton onClick={() => onBrandDelete()}>
                            <Icons.DeleteOutline sx={{ color: theme.palette.error.main }} />
                        </DeleteButton>
                        <Tooltip
                            placement='right'
                            title={
                                brandObj?.name
                                    ? <Typography sx={{ fontSize: '12px' }}>
                                        {brandObj?.name || ''}
                                    </Typography>
                                    : null
                            }
                        >
                            <MediaContainer>
                                <CardMedia
                                    src={brandObj ? (brandObj.imageLink || Noimage.src) : PlaceholderCard.src}
                                    alt={brandObj?.name}
                                    sx={{ width: '50px', height: '50px' }}
                                />
                            </MediaContainer>
                        </Tooltip>
                        <Tooltip
                            placement='top'
                            title={
                                brandObj?.name
                                    ? <Typography sx={{ fontSize: '12px' }}>
                                        {brandObj?.name}
                                    </Typography>
                                    : null
                            }
                        >
                            <Box sx={{ width: '100%' }}>
                                <Autocomplete
                                    noOptionsText={translations.personalizationSettings!.noProductsFoundLabel}
                                    options={computeBrandOptions(brandLookupResults, brandRules, 'boosted')}
                                    isOptionEqualToValue={(option, val) => option.id === val.id}
                                    renderOption={(renderProps, field) => {
                                        const brand = brandLookupResults?.find(f => f.name === field.id);
                                        const props = renderProps as React.HTMLAttributes<HTMLDivElement>;
                                        return (
                                            <Box {...props} key={field.id}>
                                                <ImageMediaContainer>
                                                    <Box>
                                                        <CardMedia
                                                            src={brand?.imageLink || Noimage.src}
                                                            alt={brand?.name}
                                                        />
                                                    </Box>
                                                    <Typography>{field.label}</Typography>
                                                </ImageMediaContainer>
                                            </Box>
                                        );
                                    }
                                    }
                                    onChange={(_, value) => {
                                        onBrandChange({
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
                                        : brand?.id
                                            ? { label: brand.id ?? '', id: brand.id ?? '' }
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
                                            name='seed-brand-selector'
                                            variant='outlined'
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            placeholder={translations.personalizationSettings!.formSeedBrandSearchBoxPlaceholder}
                                        />
                                    )}
                                />
                            </Box>
                        </Tooltip>
                        <MinMaxBox>
                            <FormControl>
                                <label htmlFor={'min'}>
                                    {translations.personalizationSettings!.crossSellRulesBrandDialogMinLabel}
                                    <Tooltip
                                        placement='right'
                                        title={translations.personalizationSettings!.crossSellRulesBrandDialogMinTooltip}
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
                                    value={brand.min}
                                    onChange={async (event: any) => {
                                        onBrandChange({
                                            ...brand,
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
                                    {translations.personalizationSettings!.crossSellRulesBrandDialogMaxLabel}
                                    <Tooltip
                                        placement='right'
                                        title={translations.personalizationSettings!.crossSellRulesBrandDialogMaxTooltip}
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
                                    value={brand.max}
                                    onChange={async (event: any) => {
                                        onBrandChange({
                                            ...brand,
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

export default BrandCard;
