export type Application = {
    label: {
        productTip: string;
        downloadToolTipText: string;
    },
    snackbar: {
        actionButtonDismiss: string;
        actionButtonRefresh: string;
    };
    link: {
        learnMoreLabel: string;
    };
    button: {
        refreshLabel: string;
        seeMoreLabel: string;
    };
    errorFramework: {
        prefixErrorText: string;
        errorDialogTitle: string;
        responseDialogDismissButtonLabel: string;
    };
    error: {
        network: string;
        400: string;
        401: string;
        403: string;
        404: string;
        405: string;
        500: string;
        multipleErrors: string;
        genericError: string;
        [key: number]: string;
    };
    searchPreview: {
        [key: string]: string;
        searchIndexNotFound: string;
    };
    success: {
        genericMessage: string;
    };
    validations: {
        required: string;
        invalidField: string;
        invalidValue: string;
        minFieldError: string;
        noQuotationMarks: string;
        somethingWentWrong: string;
        quotationInvalidMarks: string;
        fileFormat: string;
        invalidEmail: string;
        invalidNumber: string;
        numberOnly: string;
        positiveNumberOnly: string;
        passwordsDoNotMatch: string;
        emptyFile: string;
        fileSize: string;
        noSpecialCharacters: string;
        noCharactersOnlyNumber: string;
        noFileSelected: string;
        minLength: string;
        maxLength: string;
        minPasswordLength: string;
        validCluster: string;
        eachTermMaxLength: string;
        minTwoPair: string;
        noTrailingCommas: string;
        noCommas: string;
        noRecordsFound: string;
        invalidData: string;
        noOptionSelected: string;
        noTrailingSpace: string;
        noLeadingTrailingSpace: string;
        noSpace: string;
        endDateMustBeLater: string;
        startDateMustBeBefore: string;
        endDateMustBeInTheFuture: string;
        invalidDate: string;
        selectABannerPlacement: string;
        inlineBannerPosition: string;
        slotsPositionNotAllowed: string;
        inlineBannerPositionAlreadyExist: string;
        pinPositionAlreadyExist: string;
        mustStartWithLetter: string;
        greaterThanZero: string;
        zeroOrHigher: string;
        lesserThanValue: string;
        invalidJsonFormat: string;
        invalidPlaceholderFormat: string;
        pinPositionGreaterThan: string;
        pinPositionLesserThan: string;
        invalidURL: string;
    },
    comingSoon: {
        comingSoonContentTitle: string;
        comingSoonContentSubtitle: string;
        comignSoonContentButtonText: string;
    },
    redirect: {
        pageTitle: string;
        pageDescription: string;
        redirectContentTitle: string;
        redirectContentSubtitle: string;
    },
    dataTable: {
        sortByColumnAsc: string;
        sortByColumnDesc: string,
        sortedByColumnAsc: string,
        sortedByColumnDesc: string,
        clearSearch: string,
        goToNextPage: string,
        goToPreviousPage: string
        move: string
        filteringByColumn: string,
        toggleSelectAll: string,
    }
}
