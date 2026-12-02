import { ChromePicker } from 'react-color';
import { InputAdornment } from '@mui/material';
import React, { useRef, useState } from 'react';
import useOutsideClick from '@/hooks/useOutsideClick';
import { TextFieldProps } from '@mui/material/TextField';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { StyledColorPickerBox, StyledTextField } from '@/components/ui/common/color-picker/styles/Index.style';

const ColorPicker: React.FC<
    {
        value: string,
        onChange: (_value: string) => void;
    } & TextFieldProps
> = (
    {
        value,
        onChange,
        ...rest
    }
) => {
        const [pickerVisible, setPickerVisible] = useState<boolean>(false);
        const colorPickerRef = useRef<HTMLDivElement>(null);

        useOutsideClick(colorPickerRef, () => { setPickerVisible(false); });
        return (
            <Box sx={{ position: 'relative' }}>
                <StyledTextField
                    id="color-picker"
                    value={value}
                    onClick={() => setPickerVisible(true)}
                    InputProps={{
                        readOnly: true,
                        startAdornment: (
                            <InputAdornment position="start" sx={{ marginLeft: '8px' }}>
                                <StyledColorPickerBox bgColor={value}></StyledColorPickerBox>
                            </InputAdornment>
                        ),
                        endAdornment: (
                            <InputAdornment position="start">
                                <Icons.PaletteOutlined />
                            </InputAdornment>
                        )
                    }}
                    variant="standard"
                    {...rest}
                />
                {pickerVisible && (
                    <Box sx={{ position: 'absolute', bottom: '60px' }} ref={colorPickerRef}>
                        <ChromePicker color={value} onChange={(color) => onChange(color.hex)} />
                    </Box>
                )}
            </Box>
        );
    };

export default ColorPicker;
