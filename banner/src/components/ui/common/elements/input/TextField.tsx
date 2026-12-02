import React from 'react';
import { TextFieldProps, TextField as MuiTextField } from '@mui/material';

const TextField: React.FC<
    TextFieldProps
> = (
    {
        ...props
    }
) => <MuiTextField variant="standard" data-automationtestid='textfield' {...props} />;


export default TextField;
