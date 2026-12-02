import * as Yup from 'yup';
import { ProductFilter } from '@/models/ProductFilter';
import { Translations } from '@/store/translations/translation-types';
import { UNIQUE_PRODUCT_FILTER_CLASSES } from '@/components/ui/pages/data-configurations/data-transformations/product-filters/constants';

export const validationSchema = (
    translations: Partial<Translations>,
    existingFilters: ProductFilter[],
    currentFilter: ProductFilter | null
) => Yup.object().shape({
    class: Yup.string()
        .required(translations.application!.validations.required)
        .test(
            'unique-product-filter-class',
            translations.productFilters!.classBeaconBoostsValidation,
            function (value) {
                if (!value) return true;
                if (!UNIQUE_PRODUCT_FILTER_CLASSES.includes(value)) return true;
                const alreadyExists = existingFilters.some((filter) => {
                    // CREATE mode
                    if (!currentFilter) {
                        return filter.class === value;
                    }

                    // EDIT mode
                    return (
                        filter.class === value
                        && Number(filter.id) !== Number(currentFilter.id)
                    );
                });

                return !alreadyExists;
            }
        ),
    order: Yup.number()
        .required(translations.application!.validations.required)
        .positive(translations.application!.validations.zeroOrHigher)
        .max(255, translations.productFilters!.orderFieldValidation)
        .moreThan(-1, translations.application!.validations.zeroOrHigher),
    config: Yup.string()
        .required(translations.application!.validations.required)
        .transform(value => value.trim())
        .test(
            'is-valid-json',
            translations.application!.validations.invalidJsonFormat,
            value => {
                if (!value) return false;
                try {
                    JSON.parse(value);
                    return true;
                } catch (e) {
                    return false;
                }
            }
        )
});
