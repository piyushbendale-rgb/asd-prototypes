import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Chip from '@/components/ui/common/elements/data-display/Chip';

type EnrichmentType = 'colors' | 'synonyms' | 'nlp_product_discovery';

export const ChipBox = styled(Box)({
    gap: 5,
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
});

export const ChipItem = styled(Chip,
    {
        shouldForwardProp: (prop) => prop !== 'enrichmentType',
    }
)<
    {
        enrichmentType?: EnrichmentType;
    }
>(
    (
        {
            enrichmentType,
        }
    ) => {
        let background;
        let color;

        switch (enrichmentType) {
            case 'colors':
                background = theme.palette.green.light5;
                color = theme.palette.green.dark4;
                break;

            case 'synonyms':
                background = theme.palette.purple.light5;
                color = theme.palette.purple.dark3;
                break;

            case 'nlp_product_discovery':
                background = '#FFF8E1'; //TODO: Color not in palette
                color = theme.palette.orange.dark4;
                break;

            default:
                background = theme.palette.blueGrey.light5;
                color = theme.palette.athos.custom05;
                break;
        }

        return {
            height: '18px',
            borderRadius: '4px',
            padding: '8px',
            backgroundColor: background,
            color: color,
            '& .MuiChip-deleteIcon': {
                color: color,
                cursor: 'default',
            },
        };
    }
);
