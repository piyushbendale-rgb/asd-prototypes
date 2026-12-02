import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { useTranslation, useSearchConfigurations, useAppSelector, RootState } from '@/store';
import { StatsRow, StatCell } from '@/components/ui/pages/search-optimizations/conversational-search/styles/SessionUsageStats.style';

const SessionUsageStats: React.FC = () => {
    const { translations } = useTranslation();
    const { searchConfigurations } = useSearchConfigurations();

    const sessionLimit = Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_SESSION_LIMIT]?.value ?? 0);
    const { sessionUsageLimit } = useAppSelector((state: RootState) => state.conversationalSearchState);

    return (
        <>
            <Typography>{translations.conversationalSearch!.monthlySessionUsage}</Typography>
            <StatsRow>
                <StatCell>
                    <Box>
                        <Typography>{translations.conversationalSearch!.monthlySessionUsed}</Typography>
                        <Icons.AutoAwesomeOutlined />
                    </Box>
                    <Typography>{sessionUsageLimit?.sessionCount ?? 0}</Typography>
                    <Typography>{translations.conversationalSearch!.sessionsThisMonth}</Typography>
                </StatCell>

                <StatCell>
                    <Box>
                        <Typography>{translations.conversationalSearch!.monthlySessionRemaining}</Typography>
                        <Icons.PsychologyOutlined />
                    </Box>
                    <Typography>{sessionLimit - (sessionUsageLimit?.sessionCount ?? 0)}</Typography>
                    <Typography>{translations.conversationalSearch!.sessionsBudget}</Typography>
                </StatCell>

                <StatCell>
                    <Box>
                        <Typography>{translations.conversationalSearch!.monthlySessionLimit}</Typography>
                        <Icons.EventAvailableOutlined />
                    </Box>
                    <Typography>{sessionLimit}</Typography>
                    <Typography>{translations.conversationalSearch!.yourPlanPerMonth}</Typography>
                </StatCell>
            </StatsRow>
        </>
    );
};

export default SessionUsageStats;
