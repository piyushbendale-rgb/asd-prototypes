import theme from '@/components/theme';
import ActionButton from '@/components/ui/common/action-button/Index';
import { Container } from '@/components/ui/common/data-table/styles/DataTableActionCell.style';

const DataTableActionCell: React.FC<
    {
        children: React.ReactNode;
        onClick: () => void
    }
> = (
    {
        children,
        onClick
    }
) => {
        return (
            <Container>
                <ActionButton
                    textColor={theme.palette.athos.custom02}
                    onClick={onClick}
                >
                    {children}
                </ActionButton>
            </Container>
        );
    };

export default DataTableActionCell;
