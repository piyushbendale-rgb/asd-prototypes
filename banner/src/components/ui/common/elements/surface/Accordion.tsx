import React, { ReactNode, useId } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';

const Accordion: React.FC<
	Omit<
		AccordionProps,
		'title'
	> &
	{
		expandIcon?: ReactNode;
		title: ReactNode;
	}
> = (
	{
		title,
		children,
		...props
	}
) => {
		const uuid = useId();
		return (
			<MuiAccordion  {...props}>
				<AccordionSummary
					expandIcon={props.expandIcon ? props.expandIcon : <Icons.ArrowDownward />}
					aria-controls={`panel-${uuid}-content`}
					id={`panel-${uuid}-header`}
				>
					{title}
				</AccordionSummary>
				<AccordionDetails>
					{children}
				</AccordionDetails>
			</MuiAccordion>
		);
	};

export default Accordion;
