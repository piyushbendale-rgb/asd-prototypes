import * as Yup from 'yup';
import { Translations } from '@/store/translations/translation-types';
import { toIpRange, isValidIp, ipFamilyOf, isValidIpOrCidr } from '@/utils/ip';

export const validationSchema = (
    translations: Partial<Translations>,
) =>
    Yup.object().shape({
        start: Yup.string()
            .required(translations.internalIPs!.requiredStartFieldValidationMessage)
            .min(3, translations.internalIPs!.minStartLenghtValidationMessage)
            .max(49, translations.application!.validations.maxLength.replace('__length__', '49'))
            .test(
                'valid-ip',
                translations.internalIPs!.enterValidIpValidationMessage,
                value => !value || isValidIpOrCidr(value)
            ).test(
                'start-before-end',
                translations.internalIPs!.startLessthanEndValidationMessage,
                function (start) {
                    const { end } = this.parent;
                    if (!start || !end) return true;

                    const range = toIpRange(start, end);
                    if (!range) return true;

                    return range.start <= range.end;
                }
            ),

        end: Yup.string()
            .max(45, translations.application!.validations.maxLength.replace('__length__', '45'))
            .test(
                'cidr-end-empty',
                translations.internalIPs!.endIPOmittedValidationMessage,
                function (end) {
                    const { start } = this.parent;
                    if (!start || !start.includes('/')) return true;
                    return !end;
                }
            )
            .test(
                'valid-ip',
                translations.internalIPs!.enterValidIpEndValidationMessage,
                value => !value || isValidIp(value)
            ).test(
                'same-ip-family',
                translations.internalIPs!.startEndfromSameFamilyValidationMessage,
                function (end) {
                    const { start } = this.parent;
                    if (!start || !end) return true;

                    const startFamily = ipFamilyOf(start);
                    const endFamily = ipFamilyOf(end);

                    // an unparseable value is reported by the valid-ip tests.
                    return startFamily === null || endFamily === null || startFamily === endFamily;
                }
            ),

        description: Yup.string().
            max(255, translations.application!.validations.maxLength.replace('__length__', '255')),
    });
