const buttonGroup = {
    MuiButtonGroup: {
        styleOverrides: {
            root: () => ({
                boxShadow: 'none',
                fontSize: '14px',
                fontStyle: 'normal',
                fontWeight: 500,
                lineHeight: '36px',
                borderRight: 'none'
            }),
            groupedHorizontal: {
                firstButton: {
                    borderRight: 'none'
                },
                middleButton: {
                    borderRight: 'none'
                },
            }
        },
    },
};

export default buttonGroup;
