// PROTOTYPE: new — "Latest update" (reference: recommendation-updates-two-columns.html). Left: the status in
// words with the console's Update / Restart Update / Cancel Update actions. Right: what an update does, with
// the current step lit, and how old the data shoppers see is. Below: the sales data pull.
import React, { useState } from 'react';
import dayjs from 'dayjs';
import Check from '@mui/icons-material/Check';
import Close from '@mui/icons-material/Close';
import Refresh from '@mui/icons-material/Refresh';
import Autorenew from '@mui/icons-material/Autorenew';
import ErrorOutline from '@mui/icons-material/ErrorOutline';
import LockOutlined from '@mui/icons-material/LockOutlined';
import PauseCircleOutline from '@mui/icons-material/PauseCircleOutline';
import Icons from '@/components/ui/common/elements/Icons';
import AdminButton from '@/components/ui/common/admin-button/Index';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import { SalesExtractionStatus } from '@/enums/sales-extraction-status';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { cancelStatusUpdateAction, startPullSalesFromPlatformAction } from '@/store/boost-admin/action';
import StartUpdateButton from '@/components/ui/pages/personalization-settings/rules-settings/StartUpdateButton';
import { Card, Demo, Explain, Kicker, Split } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';
import {
    daysSince, formatDate, isUpdateEnabled, stepOf, stepState, toneOf, withBold
} from '@/components/ui/pages/personalization-settings/recommendation-updates/status';
import {
    Actions, CalendarTile, DataAge, DemoHeading, Note, Pipeline, SalesSection, SalesText, StatusPill, StatusTone, Step, StepMark, Why
} from '@/components/ui/pages/personalization-settings/recommendation-updates/styles/Index.style';

const PILL_ICONS: Record<StatusTone, React.ReactNode> = {
    ok: <Check />, bad: <ErrorOutline />, run: <Autorenew />, warn: <PauseCircleOutline />,
};

export const Pill: React.FC<{ tone: StatusTone; label: string }> = ({ tone, label }) => (
    <StatusPill status={tone}>{PILL_ICONS[tone]}{label}</StatusPill>
);

const useAgo = () => {
    const { translations } = useTranslation();
    const t = translations.personalizationRecommendationUpdates!;
    return (value: string) => {
        const days = daysSince(value);
        return days === 0 ? t.today : days === 1 ? t.yesterday : t.daysAgo.replace('__count__', String(days));
    };
};

const SalesData: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.personalizationRecommendationUpdates!;
    const ps = translations.personalizationSettings!;
    const ago = useAgo();
    const { pullSalesFromData: sales } = useAppSelector((state: RootState) => state.boostAdminState);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const busy = [SalesExtractionStatus.QUEUED_FOR_ORCHESTRATION, SalesExtractionStatus.RUNNING].includes(sales.status as SalesExtractionStatus);
    const tone: StatusTone = sales.status === SalesExtractionStatus.FAILED ? 'bad' : sales.status === SalesExtractionStatus.FINISHED ? 'ok' : 'run';
    const why = sales.status === SalesExtractionStatus.FAILED ? t.salesWhyFailed
        : sales.status === SalesExtractionStatus.FINISHED ? t.salesWhyFinished : t.salesWhyRunning;
    // The console's own status sentence, e.g. "Sales extraction completed. 48210 records processed in 3 minute(s)."
    const detail = (ps[`salesStatusUpdate-${sales.status}`] as string | undefined)
        ?.replace('__num_sales__', String(sales.numSalesPulled ?? 0))
        .replace('__failed_months__', String(sales.numFailedMonths ?? 0))
        .replace('__duration__', String(sales.duration ?? 0));

    return (
        <SalesSection data-automationtestid='recommendation-updates-sales'>
            <SalesText>
                <div>
                    <b>{t.salesDataTitle}</b>
                    <Pill tone={tone} label={t[`salesPill${sales.status}`] as string ?? sales.status} />
                    <Note as='span'>
                        {sales.completedAt
                            ? t.lastPulled.replace('__date__', formatDate(sales.completedAt)).replace('__ago__', ago(sales.completedAt))
                            : t.neverPulled}
                    </Note>
                </div>
                <p>{why} {detail && <Note as='span'>({detail})</Note>}</p>
            </SalesText>
            {/* Console: superuser / developer only, on Shopify, BigCommerce and Adobe Commerce feeds. Shown here for review. */}
            <AdminButton
                variant='outlined'
                disabled={busy}
                startIcon={busy ? <CircularProgress size={14} /> : <LockOutlined />}
                onClick={() => setConfirmOpen(true)}
                data-automationtestid='recommendation-updates-pull-sales'
            >
                {busy ? ps.pullingDataStateButtonLabel : ps.pullSalesDataButtonLabel}
            </AdminButton>
            <AlertDialog
                loading={false}
                openDialog={confirmOpen}
                handleClose={() => setConfirmOpen(false)}
                handleAction={async () => {
                    await appDispatch(startPullSalesFromPlatformAction());
                    setConfirmOpen(false);
                }}
                title={ps.salesUpdateDialogConfirmationTitle}
                disagreeText={ps.salesUpdateDialogConfirmationDisagreeText}
                agreeText={ps.salesUpdateDialogConfirmationAgreeTextForStart}
                confirmationText={ps.salesUpdateDialogConfirmationText}
            />
        </SalesSection>
    );
};

const UpdateCard: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.personalizationRecommendationUpdates!;
    const ps = translations.personalizationSettings!;
    const ago = useAgo();
    const { generatorStatusValues, status: { systemStatus } } = useAppSelector((state: RootState) => state.boostAdminState);
    const code = systemStatus?.status;
    const tone = toneOf(code);
    const lastUpdated = systemStatus?.lastUpdatedAt ?? null;
    const date = formatDate(lastUpdated, false);
    const since = lastUpdated ? ago(lastUpdated) : '';

    const steps = [
        [t.stepStartingUp, t.stepStartingUpHint],
        [t.stepPullingData, t.stepPullingDataHint],
        [t.stepGenerating, t.stepGeneratingHint],
        [t.stepLive, t.stepLiveHint],
    ];

    const why = (() => {
        if (tone === 'run') return t.whyRunning;
        if (code === 'Completed') return t.whyCompleted;
        const fill = (text: string) => text.replace('__date__', date).replace('__ago__', since);
        if (code?.startsWith('Failed')) return fill(t.whyFailed).replace('__step__', steps[stepOf(code) ?? 0][0]);
        if (code === generatorStatusValues.CANCELLED_BY_USER) return fill(t.whyCancelled);
        if (code === generatorStatusValues.UPDATES_PAUSED) return fill(t.whyPaused);
        return fill(t.whyOther);
    })();

    return (
        <Card aria-labelledby='latest-update-title' data-automationtestid='recommendation-updates-status-card'>
            <Split>
                <Explain>
                    <Kicker><span aria-hidden='true'><Refresh /></span>{t.kickerStatus}</Kicker>
                    <h2 id='latest-update-title'>{t.latestUpdateTitle}</h2>
                    <p>{t.latestUpdateDescription}</p>
                    <Pill tone={tone} label={(ps[`currentStatus_${code}`] as string | undefined) ?? code ?? ''} />
                    <Why aria-live='polite'>{withBold(why)}</Why>
                    <Actions>
                        {isUpdateEnabled(code)
                            ? <StartUpdateButton />
                            : <AdminButton
                                variant='outlined'
                                color='error'
                                endIcon={<Icons.CancelOutlined />}
                                disabled={code === generatorStatusValues.QUEUED_FOR_CANCELLATION}
                                onClick={() => appDispatch(cancelStatusUpdateAction())}
                                data-automationtestid='recommendation-updates-cancel'
                            >
                                {ps.cancelUpdateButtonLabel}
                            </AdminButton>
                        }
                    </Actions>
                </Explain>
                <Demo>
                    <DemoHeading>{t.whatAnUpdateDoes}</DemoHeading>
                    <Pipeline aria-label={t.progressLabel}>
                        {steps.map(([name, hint], index) => {
                            const state = stepState(code, index);
                            return (
                                <Step key={name} state={state} aria-current={state === 'now' ? 'step' : undefined}>
                                    <StepMark state={state} aria-hidden='true'>
                                        {state === 'done' ? <Check /> : state === 'fail' ? <Close /> : state === 'now' ? null : index + 1}
                                    </StepMark>
                                    <b>{name}</b>
                                    <small>{hint}</small>
                                </Step>
                            );
                        })}
                    </Pipeline>
                    <DataAge>
                        {lastUpdated && (
                            <CalendarTile aria-hidden='true'>
                                <small>{dayjs(lastUpdated).format('MMM')}</small>
                                <b>{dayjs(lastUpdated).format('D')}</b>
                            </CalendarTile>
                        )}
                        <p>
                            {lastUpdated
                                ? withBold(t.dataAge.replace('__date__', formatDate(lastUpdated)).replace('__ago__', since))
                                : t.dataAgeUnknown}
                        </p>
                    </DataAge>
                </Demo>
            </Split>
            <SalesData />
        </Card>
    );
};

export default UpdateCard;
