import React from 'react';
import CardContent from '@mui/material/CardContent';
import MuiCard, { CardProps } from '@mui/material/Card';
import CardMedia, { CardMediaProps } from '@mui/material/CardMedia';
import CardHeader, { CardHeaderProps } from '@mui/material/CardHeader';
import CardActions, { CardActionsProps } from '@mui/material/CardActions';

type GenericCardMediaProps = CardMediaProps & { height?: string, alt?: string }

const Card: React.FC<
	CardProps &
	CardMediaProps &
	CardHeaderProps &
	CardActionsProps & {
		media?: GenericCardMediaProps
		header?: CardHeaderProps
		endMedia?: GenericCardMediaProps
		actions?: CardActionsProps
	}> = (
		{
			header,
			media,
			actions,
			children,
			...props
		}
	) => {
		return (
			<MuiCard {...props}>
				{header && <CardHeader {...header} />}
				{media && <CardMedia {...media} />}
				<CardContent>
					{children}
				</CardContent>
				{actions && <CardActions {...actions} />}
				{props.endMedia && <CardMedia {...props.endMedia} />}
			</MuiCard>
		);
	};

export default Card;
