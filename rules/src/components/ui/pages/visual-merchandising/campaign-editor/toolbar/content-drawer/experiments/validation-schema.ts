import * as Yup from 'yup';
import dayjs, { Dayjs } from 'dayjs';
import { isValidDate } from '@/utils/date';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

export const validationSchema = (translations: any, parentStartAt: string | null, parentEndAt: string | null) =>
    Yup.object().shape({
        name: Yup.string()
            .required(translations.application!.validations.required)
            .matches(/^(?!\s*$).+/, translations.application!.validations.required)
            .min(1, translations.application!.validations.minLength)
            .max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
        startAt: Yup.mixed()
            .required(translations.application!.validations.required)
            .test(
                'valid-startAt',
                translations.application!.validations.invalidDate,
                function (value) {
                    return isValidDate(value);
                }
            ).test(
                'not-before-parent-startAt',
                translations.campaignEditor!.experimentStartDateValidationError,
                function (value) {
                    if (!parentStartAt || !isValidDate(value)) return true;

                    return dayjs(value as string | number | Date).isSameOrAfter(dayjs(parentStartAt));
                }
            ).test(
                'not-after-parent-endAt',
                translations.campaignEditor!.experimentStartDateAfterEndDateValidationError,
                function (value) {
                    if (!parentEndAt || !isValidDate(value)) return true;

                    return dayjs(value as string | number | Date).isSameOrBefore(dayjs(parentEndAt));
                }
            ),
        endAt: Yup.mixed()
            .required(translations.application!.validations.required)
            .test(
                'valid-endDate',
                translations.application!.validations.invalidDate,
                function (value) {
                    return isValidDate(value);
                }
            )
            .test(
                'not-after-parent-endAt',
                translations.campaignEditor!.experimentEndDateValidationError,
                function (value) {
                    if (!parentEndAt || !isValidDate(value)) return true;

                    return dayjs(value as string | number | Date).isSameOrBefore(dayjs(parentEndAt));
                }
            )
            .test(
                'not-before-parent-startAt',
                translations.campaignEditor!.experimentEndDateBeforeStartDateValidationError,
                function (value) {
                    if (!parentStartAt || !isValidDate(value)) return true;

                    return dayjs(value as string | number | Date).isSameOrAfter(dayjs(parentStartAt));
                }
            )
            .test(
                'endDate-before-experiment-startDate-check',
                translations.campaignEditor!.experimentEndDateBeforeExperimentStartDateValidationError,
                function (value) {
                    const startAt = this.resolve(Yup.ref('startAt'));
                    return (
                        isValidDate(startAt)
                        && isValidDate(value)
                        && dayjs(value as string | number | Date | Dayjs).isAfter(dayjs(startAt as string | number | Date))
                    );
                }
            )
    });
