import theme from '@/components/theme';
import { styled } from '@mui/material';
import { IndexStatus } from '@/enums/index-status';
import CommonButton from '@/components/ui/common/elements/input/Button/Index';

export const Button = styled(CommonButton,
    {
        shouldForwardProp: (prop) => prop !== 'indexStatus',
    }
)<
    {
        indexStatus?: IndexStatus;
    }>(
        (
            {
                indexStatus
            }
        ) => {
            const safeStatus = indexStatus ?? IndexStatus.DONE;

            let textColor;
            let iconColor;

            switch (safeStatus) {
                case IndexStatus.PAUSED:
                    textColor = theme.palette.athos.custom02;
                    iconColor = theme.palette.orange.main;
                    break;
                case IndexStatus.ERROR:
                case IndexStatus.REGEN_ERROR:
                    textColor = theme.palette.red.dark2;
                    iconColor = theme.palette.red.dark2;
                    break;
                default:
                    textColor = theme.palette.athos.custom02;
                    iconColor = theme.palette.athos.custom03;
            }

            return {
                p: {
                    color: textColor,
                },
                svg: {
                    color: iconColor,
                    height: '16px',
                    width: '16px',
                },
                '&& .MuiCircularProgress-root': {
                    height: '15px',
                    width: '15px',
                    svg: {
                        height: '15px',
                        width: '15px',
                    },
                },
            };
        }
    );
