import { FormikHelpers } from 'formik';
import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppSelector, useTranslation, useAppDispatch } from '@/store';
import { ImportMerchOrPersonalizationDataRequestSchema } from '@/dto/import-merch-data';
import { getJobStatusAction, setMerchandisingImportFormAction, setTrackJobFormAction } from '@/store/copy-site/action';
import { Container, TitleBox, JobContainer, InfoButton, CopiedTitle, IconWrapper, ButtonWrapper } from '@/components/ui/pages/website-settings/copy-site/merchandising-import/style/Complete.style';

const Complete: React.FC<
    {
        resetForm: FormikHelpers<ImportMerchOrPersonalizationDataRequestSchema>['resetForm']
    }
> = (
    {
        resetForm
    }
) => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [copy, setCopy] = useState(false);
    const { copySiteJobId } = useAppSelector((state: RootState) => state.copySiteState);
    const copyWebsiteInfo = async () => {
        const info = copySiteJobId;
        await navigator.clipboard.writeText(info);
        setCopy(true);
    };

    return (
        <Container>
            <Box>
                <Box>
                    <IconWrapper>
                        <Icons.Done />
                    </IconWrapper>
                    <TitleBox>
                        <Typography>{translations.copySite!.importMerchandisingCompleteTitle}</Typography>
                        <Typography>{translations.copySite!.importMerchandisingCompleteSubTitle}</Typography>
                    </TitleBox>
                </Box>
                <JobContainer>
                    <Box>
                        <Typography>{translations.copySite!.completeJobID}</Typography>
                        <Typography>{copySiteJobId}</Typography>
                    </Box>
                    <InfoButton
                        size='small'
                        variant='outlined'
                        onClick={() => copyWebsiteInfo()}
                        startIcon={<Icons.CopyAllOutlined />}
                    >
                        {copy
                            ? <CopiedTitle onAnimationEnd={() => setCopy(false)} >
                                {translations.copySite!.completeJobIDCopied}
                            </CopiedTitle>
                            : translations.copySite!.completeJobIDCopyID
                        }
                    </InfoButton>
                </JobContainer>
                <ButtonWrapper>
                    <Button
                        variant='outlined'
                        onClick={() => {
                            resetForm();
                            appDispatch(setMerchandisingImportFormAction({ type: 'CLOSE_FORM' }));
                        }}
                    >
                        {translations.copySite!.completeStartNewCopyText}
                    </Button>
                    <Button
                        variant='contained'
                        onClick={async () => {
                            appDispatch(setMerchandisingImportFormAction({ type: 'CLOSE_FORM' }));
                            appDispatch(setTrackJobFormAction({ type: 'OPEN_CREATE_FORM' }));
                            if (copySiteJobId) {
                                await appDispatch(getJobStatusAction(copySiteJobId));
                            }
                        }}
                    >
                        {translations.copySite!.completeTrackStatusText}
                    </Button>
                </ButtonWrapper>
            </Box>
        </Container>
    );
};

export default Complete;
