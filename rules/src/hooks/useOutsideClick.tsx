import { RefObject, useEffect } from 'react';

const useOutsideClick = (
    ref: RefObject<HTMLDivElement | null>,
    callback: () => void
) => {
    useEffect(() => {
        const handleClickOutside = (evt: any) => {
            if (ref.current && !ref.current.contains(evt.target)) {
                callback();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [ref, callback]);
};

export default useOutsideClick;
