import Typography from '@/components/ui/common/elements/layout/Typography';
import { SingleNote, MultiNote } from '@/components/ui/common/warning-note/styles/Index.style';

const WarningNote: React.FC<
    {
        messages: Array<string>,
        title?: string
    }
> = (
    {
        messages,
        title
    }
) => {
        // Single message
        if (messages.length === 1) {
            return (
                <SingleNote>
                    <Typography>{messages[0]}</Typography>
                </SingleNote>
            );
        }

        // Multiple messages
        return (
            <MultiNote>
                <Typography>{title}</Typography>
                {messages.map((message, index) => (
                    <Typography key={index}>{message}</Typography>
                ))}
            </MultiNote>
        );
    };

export default WarningNote;
