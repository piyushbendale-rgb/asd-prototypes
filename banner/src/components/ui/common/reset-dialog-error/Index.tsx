import { useEffect } from 'react';
import { useFormikContext } from 'formik';

const ResetDialogError: React.FC<
    {
        setDialogErrors: (_errors: Array<string>) => void;
    }
> = (
    {
        setDialogErrors
    }
) => {
        const { values } = useFormikContext();
        useEffect(() => {
            setDialogErrors([]);
        }, [setDialogErrors, values]);

        return null;
    };

export default ResetDialogError;
