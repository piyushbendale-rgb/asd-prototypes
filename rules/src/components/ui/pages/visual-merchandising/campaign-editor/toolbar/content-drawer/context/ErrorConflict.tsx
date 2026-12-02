import React from 'react';
import theme from '@/components/theme';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { ConflictBox, Wrapper, IconContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/ErrorConflict';

const ErrorConflict: React.FC<
    {
        conflictData: string;
        campaignName: string;
        campaignId: number;
        onEdit?: (_e: React.MouseEvent<SVGSVGElement, MouseEvent>) => void;
        onRemove?: (_e: React.MouseEvent<SVGSVGElement, MouseEvent>) => void;
        showRemove?: boolean;
        isLocked?: boolean;
        setCurrentContextQuery?: (_index: any) => void;
        currentPageIndex?: number;
    }
> = (
    {
        conflictData,
        campaignName,
        campaignId,
        onEdit,
        onRemove,
        showRemove = false,
        isLocked = false,
        setCurrentContextQuery,
        currentPageIndex
    }
) => {
        const { translations } = useTranslation();
        const { activeSearchContext, } = useAppSelector((state: RootState) => state.campaignEditorState);

        return (
            <ConflictBox
                active={activeSearchContext === currentPageIndex}
                locked={isLocked}
                conflict={true}
                onClick={() => setCurrentContextQuery?.(currentPageIndex)}
            >
                <Wrapper>
                    <Box>
                        <Typography>{conflictData}</Typography>
                        <Typography>
                            <ReplaceStringKeyword inputText={translations.campaignEditor!.campaignScheduleConflictError} searchText={'__campaignName__'}>
                                <Link
                                    href={`/visual-merchandising/campaigns?edit=${campaignId}`}
                                    target="_blank"
                                    label={campaignName}
                                    showUnderline
                                />
                            </ReplaceStringKeyword>
                        </Typography>
                    </Box>
                    <IconContainer>
                        <Icons.EditOutlined
                            onClick={(e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
                                e.stopPropagation();
                                if (!isLocked && onEdit) onEdit(e);
                            }}
                        />
                        {
                            showRemove
                            && (
                                <Icons.RemoveCircleOutline
                                    onClick={(e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
                                        e.stopPropagation();
                                        if (!isLocked && onRemove) onRemove(e);
                                    }}
                                    style={{ fill: theme.palette.red.dark2 }}
                                />
                            )
                        }
                    </IconContainer>
                </Wrapper>
            </ConflictBox>
        );
    };

export default ErrorConflict;
