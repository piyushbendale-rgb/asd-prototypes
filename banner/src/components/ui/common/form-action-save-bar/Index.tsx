import Box from '@/components/ui/common/elements/layout/Box';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, ButtonContainer } from '@/components/ui/common/form-action-save-bar/styles/Index.style';

const FormActionSavebar: React.FC<
    {
        open: boolean;
        message: string;
        discardButtonLabel?: string;
        submitButtonLabel?: string;
        saveButtonLabel?: string;
        onDiscard?: () => void;
        onSave?: () => void;
        isSaving: boolean;
        variantType?: string
    }
> = (
    {
        open,
        message,
        discardButtonLabel,
        submitButtonLabel,
        saveButtonLabel,
        onDiscard,
        onSave,
        isSaving,
        variantType = 'SAVE'
    }
) => {
        return (
            <Container open={open} variantType={variantType}>
                <Box><Typography>{message}</Typography></Box>
                <ButtonContainer variantType={variantType}> 
                    {
                        onDiscard
                        && <Button
                            size='small'
                            variant="text"
                            disabled={isSaving}
                            onClick={onDiscard}
                        >
                            {discardButtonLabel}
                        </Button>
                    }
                    {
                        onSave
                            ? <Button
                                size='small'
                                variant="text"
                                onClick={onSave}
                            >
                                {saveButtonLabel}
                            </Button>
                            : <SubmitButton
                                size='small'
                                isSaving={isSaving}
                                autoFocus
                            >
                                {submitButtonLabel}
                            </SubmitButton>
                    }
                </ButtonContainer>
            </Container>
        );
    };

export default FormActionSavebar;
