import { ReactNode } from 'react';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { ElementBox, Wrapper } from '@/components/ui/pages/data-configurations/field-settings/styles/FieldWrapper.style';

const FieldWrapper: React.FC<
    {
        showToolTip?: boolean,
        toolTipText?: string,
        children: ReactNode
    }
> = (
    {
        showToolTip = false,
        toolTipText,
        children
    }
) => {

        return (
            <Wrapper>
                {
                    showToolTip
                        ? <Tooltip title={toolTipText} placement='bottom'>
                            <ElementBox>
                                {children}
                            </ElementBox>
                        </Tooltip>
                        : <ElementBox>
                            {children}
                        </ElementBox>
                }
            </Wrapper>
        );
    };

export default FieldWrapper;
