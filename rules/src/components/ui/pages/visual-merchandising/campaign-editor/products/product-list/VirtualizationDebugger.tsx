import { getLocalStorageItem } from '@/utils/localStorage';
import { DebuggerPanel, DebuggerHeading, DebuggerRow } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/product-list/styles/VirtualizationDebugger.style';

const VirtualizationDebugger = (
    {
        renderedRows,
        columnsCount,
        totalProducts,
    }:
        {
            renderedRows: number;
            columnsCount: number;
            totalProducts: number;
        }
) => {
    if (getLocalStorageItem('virtualizationDebugger') !== true) {
        return null;
    }

    const renderedProducts = renderedRows * columnsCount;
    const percentage = ((renderedProducts / totalProducts) * 100).toFixed(1);

    return (
        <DebuggerPanel>
            <DebuggerHeading>
                Virtualization
            </DebuggerHeading>

            <DebuggerRow>
                <span>Rows</span>
                <strong>{renderedRows}</strong>
            </DebuggerRow>

            <DebuggerRow>
                <span>Rendered</span>
                <strong>
                    {renderedProducts} / {totalProducts}
                </strong>
            </DebuggerRow>

            <DebuggerRow>
                <span>DOM Usage</span>
                <strong>{percentage}%</strong>
            </DebuggerRow>
        </DebuggerPanel>
    );
};

export default VirtualizationDebugger;
