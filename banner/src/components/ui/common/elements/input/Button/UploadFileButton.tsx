import React from 'react';
import { ButtonProps, Button as MuiButton } from '@mui/material';

const UploadFileButton = React.forwardRef<
    HTMLButtonElement,
    ButtonProps & {
        fileName?: string;
        fileTypeAccepts?: string;
        onFileChange: (_e: React.ChangeEvent<HTMLInputElement>) => void;
    }
>(
    (
        {
            children,
            onFileChange,
            fileName,
            fileTypeAccepts,
            ...props
        },
        ref
    ) => {
        return (
            <MuiButton
                component="label"
                ref={ref}
                {...props}
                data-automationtestid='upload-file-button'
            >
                {children}
                <input
                    id={fileName}
                    name={fileName}
                    type="file"
                    accept={fileTypeAccepts}
                    onChange={onFileChange}
                    style={{ display: 'none' }}
                />
            </MuiButton>
        );
    }
);

UploadFileButton.displayName = 'UploadFileButton';

export default UploadFileButton;
