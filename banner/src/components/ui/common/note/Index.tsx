import React, { FC, ReactNode } from 'react';
import { Note as MuiNote } from '@/components/ui/common/note/styles/Index.style';

const Note: FC<{
    children: ReactNode
}
> = (
    {
        children

    }
) => {
        return (
            <MuiNote>
                {children}
            </MuiNote>
        );
    };

export default Note;
