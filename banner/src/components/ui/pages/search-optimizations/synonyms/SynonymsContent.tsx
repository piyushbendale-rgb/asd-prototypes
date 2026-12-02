import React from 'react';
import { UserRole } from '@/enums/user-roles';
import { SynonymsType } from '@/enums/synonyms-type';
import Icons from '@/components/ui/common/elements/Icons';
import { MAX_SYNONYMS_LIMIT } from '@/store/synonyms/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { setCurrentSynonymsAction, setFormAction } from '@/store/synonyms/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import EmptyList from '@/components/ui/pages/search-optimizations/synonyms/EmptyList';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import SynonymsList from '@/components/ui/pages/search-optimizations/synonyms/SynonymsList';
import UploadAction from '@/components/ui/pages/search-optimizations/synonyms/UploadAction';
import DownloadAction from '@/components/ui/pages/search-optimizations/synonyms/DownloadAction';
import { TabContentBox } from '@/components/ui/pages/search-optimizations/synonyms/styles/SynonymsContent.style';

const SynonymsContent: React.FC<
    {
        type: string
    }
> = (
    {
        type
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { groupedSynonyms, oneWaySynonyms } = useAppSelector((state: RootState) => state.synonymsState);

        const openCreateForm = () => {
            appDispatch(setCurrentSynonymsAction(null));
            appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
        };

        return (
            <>
                <TabContentBox>
                    <Box>
                        <Typography data-automationtestid='content-title'>
                            {type === SynonymsType.GROUPED
                                ? translations.synonyms!.groupSynonymsCreateFormInfoTitle
                                : translations.synonyms!.oneWaySynonymsTabPanelHeaderLabel}
                        </Typography>
                        <Typography data-automationtestid='content-subtitle'>
                            {type === SynonymsType.GROUPED
                                ? translations.synonyms!.groupSynonymsTabPanelSubheaderLabel
                                : translations.synonyms!.oneWaySynonymsTabPanelSubheaderLabel}
                        </Typography>
                    </Box>
                    <Box>
                        <Button
                            disabled={groupedSynonyms.length + oneWaySynonyms.length >= MAX_SYNONYMS_LIMIT}
                            startIcon={<Icons.Add />}
                            variant="contained"
                            onClick={openCreateForm}
                            data-automationtestid='addbutton'
                        >
                            {type === SynonymsType.GROUPED ? translations.synonyms!.groupSynonymsAddButtonLabel
                                : translations.synonyms!.oneWaySynonymsAddButtonLabel}
                        </Button>
                        <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                            <UploadAction synonymsType={type} />
                        </SecuredRoleBasedAccess>
                        <DownloadAction synonymsType={type} />
                    </Box>
                </TabContentBox>

                {type === SynonymsType.GROUPED ? (
                    groupedSynonyms.length > 0 ? (
                        <SynonymsList type={type} />
                    ) : (

                        <EmptyList type={type} />
                    )
                ) : (
                    oneWaySynonyms.length > 0 ? (
                        <SynonymsList type={type} />
                    ) : (

                        <EmptyList type={type} />
                    )
                )
                }
            </>
        );
    };

export default SynonymsContent;
