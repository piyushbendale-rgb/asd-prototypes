import React from 'react';
import { getIn } from 'formik';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import WarningNote from '@/components/ui/common/warning-note/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { BANNER_PLACEMENTS, BannerInlineSize, BannerPlacement } from '@/models/Banner';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { SectionProps } from '@/components/ui/pages/visual-promotions/banners/banner-page/types';
import { ErrorText, FormControl, HelpText, Section, SectionHead, InlineHint, InlineLabel, PlacementCheck, WarningBox, focusableTile } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import { InlineSizeRow } from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/BannerPage.style';
import { BannerContainer, CenterBannerContainer, HorizontalBanner, InlineBox, LeftBanner, ActiveBanner } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/BannerPlacementGrid.style';

// Where It Fits, the second question of the Details step (after the name): the campaign editor's placement grid, one placement only
// (a radio group). Attached campaigns show the banner in that placement; changing it warns that they will move.
// For Inline, the banner also says how many product tiles it covers (columns × rows).
const PlacementSection: React.FC<SectionProps> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
        setFieldTouched
    }
) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const selected = values.placements[0] ?? null;

    const selectPlacement = (placement: BannerPlacement) => {
        setFieldValue('placements', [placement]);
        setFieldTouched('placements', true, false);
    };

    // Arrow keys move the choice through the tiles in page order, as in a radio group.
    const step = (placement: BannerPlacement, by: number) =>
        BANNER_PLACEMENTS[(BANNER_PLACEMENTS.indexOf(placement) + by + BANNER_PLACEMENTS.length) % BANNER_PLACEMENTS.length];

    // Props that make a tile of the campaign editor's placement grid a radio button.
    const tile = (placement: BannerPlacement, fullWidth = false) => ({
        role: 'radio',
        // Only the chosen tile (or the first, when none is) is in the tab order.
        tabIndex: (selected ?? BANNER_PLACEMENTS[0]) === placement ? 0 : -1,
        active: selected === placement,
        'aria-checked': selected === placement,
        onClick: () => selectPlacement(placement),
        onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
            if (event.key === ' ' || event.key === 'Enter') {
                event.preventDefault();
                selectPlacement(placement);
            }
            const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
            if (by) {
                event.preventDefault();
                const next = step(placement, by);
                selectPlacement(next);
                event.currentTarget.parentElement?.closest('[role="radiogroup"]')
                    ?.querySelector<HTMLElement>(`[data-automationtestid="form-placement-${next}"]`)?.focus();
            }
        },
        sx: { ...focusableTile, ...(fullWidth ? { width: '100%' } : {}) },
        'data-automationtestid': `form-placement-${placement}`,
    });

    const label = (placement: BannerPlacement) => (
        <>
            {selected === placement && <PlacementCheck><Icons.Check /></PlacementCheck>}
            {t[`placement-${placement}`]}
        </>
    );

    // Product columns and rows an Inline banner covers. The desktop results grid is four columns wide.
    const SIZE_CHOICES: Record<keyof BannerInlineSize, Array<number>> = { columns: [1, 2, 3, 4], rows: [1, 2, 3] };
    const sizeSelect = (dimension: keyof BannerInlineSize) => (
        <FormControl>
            <label id={`inline-${dimension}-label`}>{t[`formInlineSize-${dimension}`]}</label>
            <StandardSelect
                fullWidth
                size='small'
                variant='outlined'
                value={values.inlineSize[dimension]}
                inputProps={{ 'aria-labelledby': `inline-${dimension}-label` }}
                onChange={(event) => setFieldValue('inlineSize', { ...values.inlineSize, [dimension]: Number(event.target.value) })}
                data-automationtestid={`form-inline-${dimension}`}
            >
                {SIZE_CHOICES[dimension].map((n) => <MenuItem key={n} value={n}>{n}</MenuItem>)}
            </StandardSelect>
        </FormControl>
    );

    // Attached campaigns that show the banner somewhere else today: they move to the chosen placement on save.
    const moving = selected ? values.campaigns.filter((c) => c.placement !== selected) : [];
    const placementError = getIn(touched, 'placements') && getIn(errors, 'placements');

    return (
        <Section>
            <SectionHead sx={{ mb: '8px' }}>
                <Typography>{t.formPlacementTitle}</Typography>
                <Typography>{t.formPlacementSubtitle}</Typography>
            </SectionHead>
            {/* Above the grid, so it shows as soon as another placement is chosen. */}
            {moving.length > 0 && selected && (
                <WarningBox>
                    <WarningNote
                        messages={[
                            (moving.length === 1 ? t.formPlacementMoveWarningOne : t.formPlacementMoveWarningMany)
                                .replace('__campaign__', moving[0].title)
                                .replace('__count__', String(moving.length))
                                .replace('__from__', t[`placement-${moving[0].placement}`])
                                .replace('__to__', t[`placement-${selected}`])
                        ]}
                    />
                </WarningBox>
            )}
            <BannerContainer sx={{ px: 0, pb: 0 }} role='radiogroup' aria-label={t.formPlacementTitle}>
                <HorizontalBanner {...tile('header', true)}>{label('header')}</HorizontalBanner>
                <HorizontalBanner {...tile('banner', true)}>{label('banner')}</HorizontalBanner>
                <CenterBannerContainer>
                    <LeftBanner {...tile('left')}>{label('left')}</LeftBanner>
                    <InlineBox>
                        <ActiveBanner {...tile('inline')}>
                            <InlineLabel>
                                <span>{label('inline')}</span>
                                <InlineHint>{t.formPlacementInlineHint}</InlineHint>
                            </InlineLabel>
                        </ActiveBanner>
                    </InlineBox>
                </CenterBannerContainer>
                <HorizontalBanner {...tile('footer', true)}>{label('footer')}</HorizontalBanner>
            </BannerContainer>
            {placementError && <ErrorText>{placementError}</ErrorText>}
            {selected === 'inline' && (
                <>
                    <InlineSizeRow data-automationtestid='form-inline-size'>
                        {sizeSelect('columns')}
                        {sizeSelect('rows')}
                    </InlineSizeRow>
                    <HelpText sx={{ mt: '4px' }}>{t.formInlineSizeHelp}</HelpText>
                </>
            )}
        </Section>
    );
};

export default PlacementSection;
