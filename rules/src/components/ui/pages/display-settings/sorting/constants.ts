import { FieldSortsDirectionType } from '@/enums/field-sorts-type';

export type Suggestion = {
  fieldId: number | null;
  direction: FieldSortsDirectionType;
  label: string;
  displaySettingsField: string;
  type: string;
  coreMappingName: string;
}

//TODO: Migrate this sortingSuggestions to backend and get through API.
// Since this is data which is configured on customers site. Hence this data configuration and its translations should be fetched from API.
export const sortingSuggestions: Suggestion[] = [
  {
    fieldId: null,
    direction: FieldSortsDirectionType.DESC,
    label: 'Most Popular',
    displaySettingsField: 'popularity',
    type: 'integer',
    coreMappingName: 'Popularity'
  },
  {
    fieldId: null,
    direction: FieldSortsDirectionType.DESC,
    label: 'Highest Rated',
    displaySettingsField: 'customerRating',
    type: 'float',
    coreMappingName: 'Customer Rating'
  },
  {
    fieldId: null,
    direction: FieldSortsDirectionType.ASC,
    label: 'Price ($-$$$)',
    displaySettingsField: 'price',
    type: 'float',
    coreMappingName: 'Price'
  },
  {
    fieldId: null,
    direction: FieldSortsDirectionType.DESC,
    label: 'Price ($$$-$)',
    displaySettingsField: 'price',
    type: 'float',
    coreMappingName: 'Price'
  },
  {
    fieldId: null,
    direction: FieldSortsDirectionType.ASC,
    label: 'Name (A-Z)',
    displaySettingsField: 'name',
    type: 'string',
    coreMappingName: 'Product Name'
  },
  {
    fieldId: null,
    direction: FieldSortsDirectionType.DESC,
    label: 'Name (Z-A)',
    displaySettingsField: 'name',
    type: 'string',
    coreMappingName: 'Product Name'
  }
];

export const numberTypes = ['integer', 'float'];
