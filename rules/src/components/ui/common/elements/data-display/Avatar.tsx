import React from 'react';
import { SxProps, Theme, } from '@mui/material';
import MuiAvatar, { AvatarProps } from '@mui/material/Avatar';

function stringToColor(string: string) {
    let hash = 0;
    let i;

    for (i = 0; i < string.length; i += 1) {
        hash = string.charCodeAt(i) + ((hash << 5) - hash);
    }
    let color = '#';
    for (i = 0; i < 3; i += 1) {
        const value = (hash >> (i * 8)) & 0xff;
        color += `00${value.toString(16)}`.slice(-2);
    }

    return color;
}

function stringAvatar(name: string, sx: SxProps<Theme> | undefined) {
    const _name = name;
    if (name.includes(' ')) {
        name = `${name.split(' ')[0][0]}${name.split(' ')[1][0]}`;
    } else {
        name = name.slice(0, 2); // Take first 2 char
    }
    return {
        sx: {
            bgcolor: stringToColor(_name),
            ...sx
        },
        children: name,
    };
}


const Avatar: React.FC<
    AvatarProps
> =
    (
        {
            children,
            src,
            sx,
            ...props
        }
    ) => {
        if (!src && !children) {
            return (<MuiAvatar sx={sx}  {...props}>-</MuiAvatar>);
        }

        if (typeof children === 'string') {
            const updatedProps = { ...stringAvatar(children, sx), ...props };
            return (<MuiAvatar {...updatedProps} />);
        }

        return (<MuiAvatar sx={sx}  {...props}>{children}</MuiAvatar>);
    };

export default Avatar;
