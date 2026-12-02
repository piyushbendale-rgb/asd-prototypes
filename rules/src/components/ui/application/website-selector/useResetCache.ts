import { useEffect, useRef } from 'react';
import { VariableSizeList } from 'react-window';

const useResetCache = (data: any) => {
  const listRef = useRef<VariableSizeList>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.resetAfterIndex(0, true);
    }
  }, [data]);

  return listRef;
};

export default useResetCache;
