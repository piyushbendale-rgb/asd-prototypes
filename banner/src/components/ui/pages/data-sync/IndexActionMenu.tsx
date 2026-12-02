import { useReducer } from 'react';
import { UserRole } from '@/enums/user-roles';
import { IndexStatus } from '@/enums/index-status';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedFormatType } from '@/enums/feed-format-type';
import { unserializePHPObj } from '@/utils/php-serialize';
import { ValidationStatus } from '@/enums/validation-status';
import { IndexingOperationTypes } from '@/store/feeds/slice';
import { handleErrorAction } from '@/store/responseHandling/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { IndexingModes } from '@/components/ui/pages/data-sync/constants';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { ActionMenu } from '@/components/ui/pages/data-sync/styles/IndexActionMenu.style';
import { updateDataSyncAction, getDataSyncStatusIntervalAction } from '@/store/feeds/data-sync-action';
import { cancelIndexingAction, setForceReIndexDialogStateAction, startIndexingAction } from '@/store/data-sync-etl-info/action';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useSearchConfigurations, useTranslation, useUserOrgRoles } from '@/store';

type MenuState = {
    anchorEl: HTMLElement | null;
    openDialog: boolean;
};

type Action =
    | { type: 'SET_ANCHOR_EL'; payload: HTMLElement | null }
    | { type: 'RESET' };

const initialState: MenuState = {
    anchorEl: null,
    openDialog: false,
};

function reducer(state: MenuState, action: Action): MenuState {
    switch (action.type) {
        case 'SET_ANCHOR_EL':
            return { ...state, anchorEl: action.payload };
        default: //RESET state
            return initialState;
    }
}

const IndexActionMenu: React.FC = () => {
    const [state, dispatch] = useReducer(reducer, initialState);
    const { anchorEl } = state;
    const open = Boolean(anchorEl);
    const orgLevelRoles = useUserOrgRoles();
    const appDispatch = useAppDispatch();
    const { firstFeed, dataSyncFeed } = useFeeds();
    const { translations } = useTranslation();
    const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
    const { searchConfigurations } = useSearchConfigurations();
    const isDeltaIndexingEnabled = ['1', 1, 'true'].includes(searchConfigurations?.[SearchConfigurationName.DELTA_INDEXING]?.value || 0);
    let isDataSyncDisabled = false;
   
    const parsedConfig = firstFeed.formatConfig ? unserializePHPObj(firstFeed.formatConfig) : {};

    switch (firstFeed.format) {
        case FeedFormatType.SHOPIFY:
            if (!firstFeed.username && !firstFeed.password) {
                isDataSyncDisabled = true;
            }
            break;

        case FeedFormatType.BIG_COMMERCE:
            if (!firstFeed.username && !firstFeed.password && !firstFeed.url) {
                isDataSyncDisabled = true;
            }
            break;

        case FeedFormatType.ADOBE_COMMERCE:
            const { accessToken, accessTokenSecret, consumerKey, consumerSecret } = parsedConfig;
            if (!accessToken && !accessTokenSecret && !consumerKey && !consumerSecret) {
                isDataSyncDisabled = true;
            }
            break;

        case FeedFormatType.JSON:
        case FeedFormatType.CSV:
        case FeedFormatType.XML:
            if (!firstFeed.url) {
                isDataSyncDisabled = true;
            }
            break;

        default:
            break;
    }

    const handleChange = async (operationType: IndexingOperationTypes) => {
        let mode: string | undefined;
        try {
            const updatedFeed = {
                ...dataSyncFeed,
                executionMode: 'MANUAL'
            };
            dispatch({ type: 'SET_ANCHOR_EL', payload: null });

            switch (operationType) {
                case 'UPDATE_INDEX':
                    mode = IndexingModes.UPDATE_INDEX;
                    break;
                
                case 'UPDATE_INDEX_FULL':
                    mode = IndexingModes.UPDATE_INDEX_FULL;
                    break;

                case 'SKIP_REGEN':
                    mode = IndexingModes.SKIP_REGEN;
                    break;

                case 'SKIP_VERSIONING':
                    mode = IndexingModes.SKIP_VERSIONING;
                    break;

                case 'STOP_INDEX':
                    let isRegen = false;
                    if ([ValidationStatus.REGEN_WAITING, ValidationStatus.REGEN_RUNNING].includes(dataSyncFeed.validationStatus ?? '')) {
                        updatedFeed.validationStatus = ValidationStatus.DONE;
                        isRegen = true;
                    }

                    if ([IndexStatus.CANCELLED, IndexStatus.DONE, IndexStatus.ERROR].includes(dataSyncFeed.indexStatus as IndexStatus)) {
                        throw new Error(translations.dataSync!.stopValidationFailedMessage);
                    }

                    await appDispatch(cancelIndexingAction(isRegen));
                    await appDispatch(getDataSyncStatusIntervalAction());

                    return;
                case 'FORCE_INDEX':
                    appDispatch(setForceReIndexDialogStateAction(true));
                    return;

                case 'CANCEL_VALIDATION':
                    updatedFeed.validationStatus = ValidationStatus.DONE;
                    updatedFeed.validationRequestedBy = '';
                    updatedFeed.validationMessage = '';
                    break;

                default:
                    return;
            }

            if (mode) {
                await appDispatch(startIndexingAction(mode));
                await appDispatch(getDataSyncStatusIntervalAction());
                return;
            }

            await appDispatch(updateDataSyncAction(firstFeed.id ?? 0, updatedFeed));
            await appDispatch(getDataSyncStatusIntervalAction());

        } catch (error) {
            appDispatch(handleErrorAction({ error: error as Error, showSnackbar: true }));
        }
    };
    const updateIndex = { text: isDeltaIndexingEnabled ? translations.dataSync?.menuUpdateIndexDelta : translations.dataSync!.menuUpdateIndex, disabled: false };

    if (
        [
            IndexStatus.REGEN_RUNNING,
            IndexStatus.PARSER_WAITING,
            IndexStatus.PARSER_RUNNING,
            IndexStatus.CS_IMPORT_WAITING,
            IndexStatus.CS_IMPORT_PENDING,
            IndexStatus.CS_EXPORT_WAITING,
            IndexStatus.CS_EXPORT_PENDING,
            IndexStatus.RUNNING,
            IndexStatus.INDEX_RETRY
        ].includes(dataSyncFeed.indexStatus)
        || [
            IndexStatus.WAITING,
            IndexStatus.WAITING,
            IndexStatus.REGEN_DONE,
        ].includes(dataSyncFeed.indexStatus)
        || dataSyncFeed.indexStatus === 'cancelled'
    ) {
        updateIndex.text = translations.dataSync!.menuUpdateIndexUpdating;
        updateIndex.disabled = true;
    } else if (isSiteIndexedAlready || firstFeed.updateIntervalMinutes === -1) {
        updateIndex.text = isDeltaIndexingEnabled ? translations.dataSync?.menuUpdateIndexDelta : translations.dataSync!.menuUpdateIndex;
        updateIndex.disabled = true;
    } else {
        updateIndex.text = isDeltaIndexingEnabled ? translations.dataSync?.menuUpdateIndexDelta : translations.dataSync!.menuUpdateIndex;
        updateIndex.disabled = false;
    }

    return (
        <>
            <Button
                variant='outlined'
                endIcon={<Icons.ArrowDropDown />}
                onClick={(event) => dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget })}
                disabled={isDataSyncDisabled}
            >
                {translations.dataSync!.menuActionLabel}
            </Button>
            <ActionMenu
                id="data-sync-menu"
                open={open}
                anchorEl={anchorEl}
                onClose={() => dispatch({ type: 'SET_ANCHOR_EL', payload: null })}
                MenuListProps={{ 'aria-labelledby': 'dataSync-action-menu' }}
                menuItems={[
                    {
                        key: isDeltaIndexingEnabled ? translations.dataSync!.menuUpdateIndexDelta : translations.dataSync!.menuUpdateIndex,
                        onClick: () => handleChange('UPDATE_INDEX'),
                        children: <Typography>{updateIndex.text}</Typography>,
                        disabled: ![IndexStatus.DONE, IndexStatus.CANCELLED, IndexStatus.ERROR, IndexStatus.REGEN_ERROR, IndexStatus.PAUSED].includes(dataSyncFeed.indexStatus),
                    },
                    ...(isDeltaIndexingEnabled
                        ? [
                            {
                                key: translations.dataSync!.menuUpdateIndexFull,
                                onClick: () => handleChange('UPDATE_INDEX_FULL'),
                                children: <Typography>{translations.dataSync!.menuUpdateIndexFull}</Typography>,
                                disabled: ![IndexStatus.DONE, IndexStatus.CANCELLED, IndexStatus.ERROR, IndexStatus.REGEN_ERROR, IndexStatus.PAUSED].includes(dataSyncFeed.indexStatus),
                            },
                        ]
                        : []),
                    ...(orgLevelRoles?.includes(UserRole.ROLE_SUPERUSER || UserRole.ROLE_DEVELOPER)
                        ? [
                            {
                                key: translations.dataSync!.menuUpdateIndexSkipRegen,
                                onClick: () => handleChange('SKIP_REGEN'),
                                children: (
                                    <Typography>
                                        {translations.dataSync!.menuUpdateIndexSkipRegen}
                                        <Icons.LockOutlined />
                                    </Typography>
                                ),
                                disabled: ![IndexStatus.DONE, IndexStatus.CANCELLED, IndexStatus.ERROR, IndexStatus.REGEN_ERROR, IndexStatus.PAUSED].includes(dataSyncFeed.indexStatus),
                            },
                            {
                                key: translations.dataSync!.menuReindexSkipVersioning,
                                onClick: () => handleChange('SKIP_VERSIONING'),
                                children: (
                                    <Typography>
                                        {translations.dataSync!.menuReindexSkipVersioning}
                                        <Icons.LockOutlined />
                                    </Typography>
                                ),
                                disabled: ![IndexStatus.DONE, IndexStatus.CANCELLED, IndexStatus.ERROR, IndexStatus.REGEN_ERROR, IndexStatus.PAUSED].includes(dataSyncFeed.indexStatus),
                            },
                            {
                                key: translations.dataSync!.menuStopIndex,
                                onClick: () => handleChange('STOP_INDEX'),
                                children: (
                                    <Typography>
                                        {translations.dataSync!.menuStopIndex}
                                        <Icons.LockOutlined />
                                    </Typography>
                                ),
                            },
                            {
                                key: translations.dataSync!.menuForceIndex,
                                onClick: () => handleChange('FORCE_INDEX'),
                                children: (
                                    <Typography>
                                        {translations.dataSync!.menuForceIndex}
                                        <Icons.LockOutlined />
                                    </Typography>
                                ),
                            },
                            {
                                key: translations.dataSync!.menuCancelValidation,
                                onClick: () => handleChange('CANCEL_VALIDATION'),
                                children: (
                                    <Typography>
                                        {translations.dataSync!.menuCancelValidation}
                                        <Icons.LockOutlined />
                                    </Typography>
                                ),
                                disabled: ![
                                    ValidationStatus.REGEN_WAITING,
                                    ValidationStatus.REGEN_RUNNING,
                                    ValidationStatus.RUNNING,
                                    ValidationStatus.CS_EXPORT_WAITING,
                                    ValidationStatus.CS_EXPORT_PENDING,
                                ].includes(dataSyncFeed.validationStatus),
                            },
                        ]
                        : []),
                ]}
            />

        </>
    );

};

export default IndexActionMenu;
