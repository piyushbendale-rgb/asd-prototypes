import React from 'react';
import MuiBreadcrumbs, { BreadcrumbsProps } from '@mui/material/Breadcrumbs';

const Breadcrumbs: React.FC<
    BreadcrumbsProps
> = (
    {
        children,
        ...props
    }) => <MuiBreadcrumbs {...props}>{children}</MuiBreadcrumbs>;


export default Breadcrumbs;
