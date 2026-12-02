import React, { useRef } from 'react';
import { isEmpty } from '@/utils/object';
import { UserRole } from '@/enums/user-roles';
import Radio from '@/components/ui/common/elements/input/Radio';
import { InfoOutlined, LockOutlined } from '@mui/icons-material';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { SearchPreviewProductFeatures } from '@/enums/search-preview-product-features';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { ExperimentalSort, ProductCardView, ProductFeatures } from '@/store/search-preview/slice';
import ToolbarOptionsSkeleton from '@/components/ui/pages/search-preview/toolbar/content-drawer/options/ToolbarOptionsSkeleton';
import { useTranslation, useAppDispatch, useAppSelector, useSelectedWebsite, RootState, useFeaturePermissions } from '@/store';
import { updateProductCardSettingsAction, updateProductFeaturesAction, setExperimentalSortingAction, toggleHybridSearchStateAction } from '@/store/search-preview/action';
import { Wrapper, Container, Title, RadioGroup, RadioLabel, FeatureSection, AdminTitle, FeatureSectionLabel, IconButton, SecondaryTitle, SectionLabel, TextField } from '@/components/ui/pages/search-preview/toolbar/content-drawer/options/styles/ToolbarContent.style';

const ToolbarContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const ref = useRef<HTMLInputElement>(null);
    const selectedWebsite = useSelectedWebsite();
    const { previewProducts, productCardSettings, productFeatures, experimentalSorting, isLoading, isHybridSearch } = useAppSelector((state: RootState) => state.searchPreviewState);
    const { featurePermissions } = useFeaturePermissions();

    if (ref.current) ref.current.value = productCardSettings.baseImageUrl ?? '';
    const setBaseImageUrl = () => {
        const value = (ref.current?.value ?? '').trim();
        appDispatch(updateProductCardSettingsAction({ baseImageUrl: value ?? '' }));
    };

    return (
        <ToolbarOptionsSkeleton loading={isLoading && isEmpty(previewProducts)}>
            <Wrapper>
                <Container>
                    <Title>{translations.searchPreview!.optionsViewLabel}</Title>
                    <RadioGroup
                        row
                        value={productCardSettings.view}
                        onChange={(e) => appDispatch(updateProductCardSettingsAction(
                            {
                                'view': (e.target?.value as ProductCardView)
                            }
                        ))}
                    >
                        <RadioLabel
                            control={<Radio />}
                            value={'advanced'}
                            isSelected={productCardSettings.view === 'advanced'}
                            label={translations.searchPreview!.advancedLabel}
                        />
                        <RadioLabel
                            control={<Radio />}
                            value={'simple'}
                            isSelected={productCardSettings.view === 'simple'}
                            label={translations.searchPreview!.simpleLabel}
                        />
                    </RadioGroup>
                </Container>

                {featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED] === true
                    && <Container>
                        <Title>{translations.searchPreview!.optionsSearchModeLabel}</Title>
                        <RadioGroup
                            row
                            value={isHybridSearch ? '1' : '0'}
                            onChange={(e) => appDispatch(toggleHybridSearchStateAction(e.target.value))}
                        >
                            <RadioLabel
                                control={<Radio />}
                                value={'0'}
                                isSelected={isHybridSearch === false}
                                label={translations.searchPreview!.aiEnrichedSearchLabel}
                                sx={{ '.MuiFormControlLabel-label': { whiteSpace: 'pre-line' } }}
                            />
                            <RadioLabel
                                control={<Radio />}
                                value={'1'}
                                isSelected={isHybridSearch === true}
                                label={translations.searchPreview!.hybridSearchLabel}
                                sx={{ '.MuiFormControlLabel-label': { whiteSpace: 'pre-line' } }}
                            />
                        </RadioGroup>
                    </Container>
                }

                <Container>
                    <Title>{translations.searchPreview!.optionsFeaturesLabel}</Title>
                    {React.Children.toArray(Object.keys(productFeatures).map((feature) => {
                        const typedKey = feature as ProductFeatures;

                        if (!productFeatures[typedKey]) return;
                        const { isChecked } = productFeatures[typedKey];
                        const VisibilityOutlinedIcon = isChecked ? 'VisibilityOutlined' : 'VisibilityOffOutlined';
                        const showTooltip = [SearchPreviewProductFeatures.INTELLISUGGEST_ELEVATIONS, SearchPreviewProductFeatures.SPELL_CORRECTION].includes(typedKey);

                        return (
                            <FeatureSection
                                isVisible={isChecked}
                                onClick={() => appDispatch(updateProductFeaturesAction(
                                    {
                                        [typedKey]: { isChecked: !isChecked }
                                    }
                                ))}>
                                <FeatureSectionLabel isVisible={isChecked}>
                                    {showTooltip &&
                                        <Tooltip
                                            title={translations.searchPreview![`featuresLabel-${typedKey}TooltipContent`]}
                                            placement='top'
                                        >
                                            <InfoOutlined sx={{ width: '15px', mr: '4px' }} />
                                        </Tooltip>
                                    }
                                    {translations.searchPreview![`featuresLabel-${typedKey}`]}
                                </FeatureSectionLabel>
                                <IconButton
                                    icon={VisibilityOutlinedIcon}
                                    isVisible={isChecked}
                                    aria-label='visibility'
                                />
                            </FeatureSection>
                        );
                    }))}
                </Container>

                <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                    <AdminTitle>
                        {translations.searchPreview!.adminOptionsLabel}
                        <LockOutlined />
                    </AdminTitle>
                    <Container sx={{ border: 'none' }}>
                        <SectionLabel>{translations.searchPreview!.optionsExperimentalLabel}</SectionLabel>
                        <RadioGroup
                            row
                            value={experimentalSorting}
                            isDisabled={isHybridSearch}
                            onChange={(e) => appDispatch(setExperimentalSortingAction(e.target.value as ExperimentalSort))}
                        >
                            <RadioLabel
                                control={<Radio />}
                                value={'discrete-strict'}
                                isSelected={experimentalSorting === 'discrete-strict'}
                                label={translations.searchPreview!.discreteStrictLabel}
                                disabled={isHybridSearch}
                            />
                            <RadioLabel
                                control={<Radio />}
                                value={'discrete-loose'}
                                isSelected={experimentalSorting === 'discrete-loose'}
                                label={translations.searchPreview!.discreteLooseLabel}
                                disabled={isHybridSearch}
                            />
                        </RadioGroup>
                    </Container>

                    <Container>
                        <SecondaryTitle>{translations.searchPreview!.optionsBaseImageUrlLabel}</SecondaryTitle>
                        <RadioGroup
                            row
                            value={productCardSettings.baseImageUrl}
                            onChange={(e) => appDispatch(updateProductCardSettingsAction({ baseImageUrl: e.target.value }))}
                        >
                            <RadioLabel
                                control={<Radio />}
                                value={''}
                                sx={{ width: '40%' }}
                                isSelected={productCardSettings.baseImageUrl === ''}
                                label={translations.searchPreview!.offLabel}
                            />
                            <RadioLabel
                                control={<Radio />}
                                sx={{ width: '60%' }}
                                value={selectedWebsite?.name}
                                isSelected={productCardSettings.baseImageUrl === selectedWebsite?.name}
                                label={selectedWebsite?.name}
                            />
                        </RadioGroup>
                        <TextField
                            inputRef={ref}
                            fullWidth
                            size="small"
                            defaultValue={productCardSettings.baseImageUrl}
                            variant="outlined"
                            placeholder={translations.searchPreview!.customUrlLabel}
                            InputProps={{
                                endAdornment: (
                                    <>
                                        <IconButton
                                            icon={'Link'}
                                            onClick={setBaseImageUrl}
                                        />
                                    </>
                                )
                            }}
                        />
                    </Container>
                </SecuredRoleBasedAccess>
            </Wrapper>
        </ToolbarOptionsSkeleton>
    );
};

export default ToolbarContent;
