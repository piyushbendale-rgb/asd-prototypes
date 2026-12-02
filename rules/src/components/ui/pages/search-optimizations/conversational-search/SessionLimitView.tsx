import { UserRole } from '@/enums/user-roles';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import SearchConfigurationName from '@/enums/search-configuration-name';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/search-optimizations/conversational-search/SessionLimitForm';
import { useTranslation, useSearchConfigurations, useUserOrgRoles, useAppSelector, RootState } from '@/store';
import { ContentWrapper, TitleSubtitleWrapper, FormControl, Card, Header, UsageWrapper, StatGroup, Stat, NotesContainer, NotesList } from '@/components/ui/pages/search-optimizations/conversational-search/styles/SessionLimitView.style';

const SessionLimitView: React.FC<
    {
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        handleChange: React.ChangeEventHandler<HTMLInputElement>;
        values: FormikValues;
    }
> = (
    {
        errors,
        touched,
        setFieldTouched,
        handleChange,
        values
    }
) => {
        const { translations } = useTranslation();
        const { searchConfigurations } = useSearchConfigurations();
        const orgLevelRoles = useUserOrgRoles();
        const sessionLimit = Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_SESSION_LIMIT]?.value ?? 0);
        const { sessionUsageLimit } = useAppSelector((state: RootState) => state.conversationalSearchState);

        return (
            <>
                <Card>
                    <Header>
                        <Typography>
                            {translations.conversationalSearch!.sessionLimitMonthlySessionUsageHeading}
                        </Typography>
                        <Icons.LockOutlined />
                    </Header>

                    <UsageWrapper>
                        <StatGroup>
                            <Typography>
                                {translations.conversationalSearch!.sessionLimitCurrentMonthUsageText}
                            </Typography>
                            <Stat>
                                <Typography>{sessionUsageLimit?.sessionCount ?? 0}</Typography>
                                <Typography>{translations.conversationalSearch!.sessionLimitUsed}</Typography>
                            </Stat>
                            <Stat>
                                <Typography>{sessionLimit - (sessionUsageLimit?.sessionCount ?? 0)}</Typography>
                                <Typography>{translations.conversationalSearch!.sessionLimitRemaining}</Typography>
                            </Stat>
                        </StatGroup>
                        <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_DEVELOPER]}>
                            <StatGroup>
                                <Typography>{translations.conversationalSearch!.sessionLimitCurrentMonthlyLimitText}</Typography>
                                <Stat>
                                    <Typography>{sessionLimit}</Typography>
                                    <Typography>{translations.conversationalSearch!.sessionLimitCurrentMonthlyLimit}</Typography>
                                </Stat>
                            </StatGroup>
                        </SecuredRoleBasedAccess>
                    </UsageWrapper>
                    <ContentWrapper>
                        <TitleSubtitleWrapper>
                            <Box>
                                <Typography>{translations.conversationalSearch!.monthlySessionLimitTitle}</Typography>
                                <Typography>{translations.conversationalSearch!.monthlySessionLimitSubTitle}</Typography>
                            </Box>
                            {!orgLevelRoles?.includes(UserRole.ROLE_DEVELOPER) && (
                                <Box>
                                    <Typography>{sessionLimit}</Typography>
                                    <Typography>
                                        {translations.conversationalSearch!.sessionLimitSessionPerMonth}
                                    </Typography>
                                </Box>
                            )}
                        </TitleSubtitleWrapper>
                        <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_DEVELOPER]}>
                            <FormControl>
                                <TextField
                                    fullWidth
                                    size='small'
                                    id='monthlySessionLimit'
                                    name='monthlySessionLimit'
                                    variant='outlined'
                                    value={values.monthlySessionLimit}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('monthlySessionLimit')}
                                    placeholder={translations.conversationalSearch!.monthlySessionLimitPlaceholder}
                                    error={(errors.monthlySessionLimit && touched.monthlySessionLimit) || false}
                                    helperText={<ErrorMessage name='monthlySessionLimit' />}
                                />
                            </FormControl>
                        </SecuredRoleBasedAccess>
                    </ContentWrapper>
                </Card>
                <NotesContainer>
                    <Box>
                        <Icons.InfoOutlined />
                        <Typography>{translations.conversationalSearch!.sessionLimitNotesHeading}</Typography>
                    </Box>
                    <NotesList>
                        <li>{translations.conversationalSearch!.sessionLimitNotePoint1}</li>
                        <li>{translations.conversationalSearch!.sessionLimitNotePoint2}</li>
                        <li>{translations.conversationalSearch!.sessionLimitNotePoint3}</li>
                    </NotesList>
                    <Typography>{translations.conversationalSearch!.sessionLimitNotesFooter}</Typography>
                </NotesContainer>
            </>
        );
    };

export default SessionLimitView;
