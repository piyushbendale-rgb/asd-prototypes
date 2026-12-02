
import { CardProps, CardHeaderProps } from '@mui/material';
import { Card, CardHeader, CardContent } from '@/components/ui/common/dialog-card/styles/Index.style';

const DialogCard: React.FC<
	CardProps &
	CardHeaderProps &
	{
		header?: CardHeaderProps,
		isSelected?: boolean,
	}> = (
		{
			header,
			isSelected,
			children,
			...props
		}
	) => {
		return (
			<Card
				{...props}
				isSelected={isSelected}
			>
				{header &&
					<CardHeader
						{...header}
						isSelected={isSelected}
					/>
				}
				<CardContent>
					{children}
				</CardContent>
			</Card>
		);
	};

export default DialogCard;
