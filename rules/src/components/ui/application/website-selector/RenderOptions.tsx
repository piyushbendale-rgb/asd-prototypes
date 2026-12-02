import React from 'react';
import { RootState, useAppSelector } from '@/store';
import { ListChildComponentProps } from 'react-window';
import TextHighlighter from '@/components/ui//common/text-highlighter/Index';
import { Group, Options } from '@/components/ui/application/website-selector/styles/RenderOptions.style';

const RenderOptions = (props: ListChildComponentProps) => {
  const { selectedWebsite, keyword } = useAppSelector((state: RootState) => state.websitesState);
  const { data, index, style } = props;

  const dataSet = data[index];

  if (dataSet.hasOwnProperty('group')) {
    return (
      <Group style={{ ...style }}>
        {dataSet.group}
      </Group>
    );
  }

  const { key, ...optionProps } = dataSet[0];
  const { label, id } = dataSet[1];

  return (
    <Options
      key={key}
      noWrap
      style={{ ...style }}
      selected={selectedWebsite.name === label}
      data-automationtestid={`websiteSelector-option-${index}`}
      {...optionProps}
    >
      <TextHighlighter text={label} keyword={keyword} />
      <TextHighlighter text={id} keyword={keyword} />
    </Options>
  );
};

export default RenderOptions;
