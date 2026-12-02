import * as Yup from 'yup';
import dayjs, { Dayjs } from 'dayjs';
import { isValidDate } from '@/utils/date';
import { Translations } from '@/store/translations/translation-types';

export const validationSchema = (translations: Partial<Translations>) =>
    Yup.object().shape({
        title: Yup.string()
            .required(translations.application!.validations.required)
            .max(255, translations.application!.validations.maxLength.replace('__length__', '255'))
            .matches(/^(?!\s*$).+/, translations.application!.validations.required),
        enabled: Yup.boolean()
            .required(translations.application!.validations.required),
        startAt: Yup.mixed()
            .nullable()
            .notRequired()
            .test('valid-startDate', translations.application!.validations.invalidDate, function (value) {
                if (value === null) return true;
                return isValidDate(value);
            })
            .test('starDate-check', translations.application!.validations.startDateMustBeBefore, function (value) {
                if (value === null) return true;
                const endAt = this.resolve(Yup.ref('endAt'));
                if (endAt === null) return true;
                return dayjs(value as string | number | Date | Dayjs).isBefore(dayjs(endAt as string | number | Date));
            }),
        endAt: Yup.mixed()
            .nullable()
            .notRequired()
            .test('valid-endDate', translations.application!.validations.invalidDate, function (value) {
                if (value === null) return true;
                return isValidDate(value);
            })
            .test('endDate-check', translations.application!.validations.endDateMustBeLater, function (value) {
                if (value === null) return true;
                const startAt = this.resolve(Yup.ref('startAt'));
                if (startAt === null) return true;
                return dayjs(value as string | number | Date | Dayjs).isAfter(dayjs(startAt as string | number | Date));
            })
    });
