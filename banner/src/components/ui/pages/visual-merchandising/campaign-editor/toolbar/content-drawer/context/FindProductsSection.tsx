import theme from '@/components/theme';
import { InputAdornment } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import NoData from '@/components/ui/common/no-data-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { Action } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ToolbarContent';
import { Section, SectionSubtitle, SectionTitle, Triggers, ButtonContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/FindProducts.style';

const FindProductsSection: React.FC<
    {
        handleOpenDialog: React.Dispatch<Action>,
    }
> = (
    {
        handleOpenDialog
    }
) => {
        const { translations } = useTranslation();
        const { parentCampaignEditorState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { fields, fieldMapByKeyId } = useFields();
        const appDispatch = useAppDispatch();

        const handleRemoveTrigger = () => {
            const updatedContext = parentCampaignEditorState.contexts.filter((_context, i) => i !== 0);
            appDispatch(setParentCampaignEditorFormStateAction('CONTEXT', { contexts: updatedContext }, true));
        };

        const findProductsData = parentCampaignEditorState?.contexts.map((context) => {
            const { data } = context;
            const { filters = [], queries = [] } = data;

            // Generate query descriptions
            const queryDescriptions = queries
                .filter(({ query }: { query: string }) => Boolean(query))
                .map(({ query, type }: { query: string; type: string }) =>
                    type === 'exact'
                        ? translations.campaign!.tooltipContextQuerySearchFor.replace('__query__', query)
                        : translations.campaign!.tooltipContextQuerySearch.replace('__query__', query)
                );

            // Generate filter descriptions
            const filterDescriptions = filters.map((filter: { field: any; value: any }) => {
                let displayLabel = filter.field;
                if (fields) {
                    const matchedField = fields.find((field) => fieldMapByKeyId[field].key === filter.field);
                    if (matchedField && fieldMapByKeyId[matchedField].displayName && fieldMapByKeyId[matchedField].displayName !== filter.field) {
                        displayLabel = `${fieldMapByKeyId[matchedField].displayName} (${filter.field})`;
                    }
                }
                return `${displayLabel}: ${filter.value}`;
            });


            const combined = [...queryDescriptions, ...filterDescriptions];
            return combined.length > 0
                ? combined.join(' ' + translations.campaign!.tooltipANDJoin + ' ')
                : null;
        }).filter(Boolean);

        return (
            <Section>
                <SectionTitle>{translations.campaignEditor!.findProductstitle}</SectionTitle>
                <SectionSubtitle>{translations.campaignEditor!.findProductSubTitle}</SectionSubtitle>

                {
                    findProductsData.length === 0
                    && <NoData text={translations.campaignEditor!.findProductNoTriggers} />
                }

                {
                    findProductsData.length > 0
                    &&
                    <Triggers>
                        <TextField
                            value={findProductsData}
                            size="small"
                            placeholder={translations.campaignEditor!.contextPageSegmentTagNoDataText}
                            variant="outlined"
                            fullWidth

                            InputProps={{
                                readOnly: true,
                                endAdornment: (
                                    <InputAdornment
                                        position="end"
                                    >
                                        <Icons.EditOutlined onClick={() => handleOpenDialog({ type: 'OPEN_FIND_PRODUCTS_DIALOG' })} sx={{ width: '16px', mr: '10px', fill: theme.palette.primary.main }} />
                                        <Icons.RemoveCircleOutline onClick={() => handleRemoveTrigger()} sx={{ width: '16px', mr: '10px', fill: theme.palette.red.dark2 }} />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Triggers>
                }
                <ButtonContainer>
                    {
                        findProductsData.length === 0
                        && <Button
                            size="small"
                            startIcon={<Icons.Add />}
                            disabled={findProductsData.length > 0}
                            variant="outlined"
                            onClick={() => handleOpenDialog({ type: 'OPEN_FIND_PRODUCTS_DIALOG' })}
                        >
                            {translations.campaignEditor!.contextPageAddQueryConditionsText}
                        </Button>
                    }
                </ButtonContainer>
            </Section >
        );
    };

export default FindProductsSection;
