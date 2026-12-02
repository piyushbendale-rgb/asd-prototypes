import { Form, Formik } from 'formik';
import React, { useEffect } from 'react';
import { InputAdornment } from '@mui/material';
import { deleteWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { getProductsByBulkImportAction } from '@/store/campaign-search-products/action';
import { bulkImportProductAction } from '@/store/campaign-editor/enhance-pin-product-action';
import ProductList from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/ProductList';
import ExampleProducts from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/ExampleProducts';
import { ButtonContainer, ProductBanner } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/styles/BulkImport.style';

const BulkImport = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const bulkImportProductList = useSyncExternalWindowStore('campaign-bulkImportProductList');
    const { uiLockState } = useAppSelector((state: RootState) => state.campaignEditorState);
    
    const formatText = (text: string) => text.trim().split(',').map((id: string) => id.trim());

    useEffect(() => {
        return () => {
            deleteWindowItem('campaign-bulkImportProductList');
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <Box sx={{ padding: '16px' }}>
            <Formik
                initialValues={{ value: '' }}
                enableReinitialize={true}
                onReset={() => deleteWindowItem('campaign-bulkImportProductList')}
                onSubmit={(_values, { resetForm }) => {
                    appDispatch(bulkImportProductAction(bulkImportProductList));
                    resetForm();
                }}
            >
                {({ values, setFieldValue, submitForm, resetForm }) => {
                    return (
                        <Form data-automationtestid='form'>
                            <Box>
                                <TextField
                                    fullWidth
                                    size='small'
                                    disabled={uiLockState[CampaignEditorSettingsTypes.PRODUCTS]}
                                    variant='outlined'
                                    value={values.value}
                                    placeholder={translations.campaignEditor!.pasteSKUs}
                                    onPaste={(event: React.ClipboardEvent<HTMLDivElement>) => {
                                        const text = formatText(event.clipboardData.getData('text'));
                                        setFieldValue('value', text.toString());
                                        appDispatch(getProductsByBulkImportAction(text));
                                    }}
                                    InputProps={{
                                        endAdornment:
                                            <InputAdornment
                                                sx={{ mx: '12px' }}
                                                position="end"
                                            >
                                                <Icons.ContentPasteGoOutlined />
                                            </InputAdornment>
                                    }}
                                />
                            </Box>
                            {
                                (bulkImportProductList?.length || 0) === 0 && values.value !== ''
                                    ? <Box sx={{ m: '10px 0' }}><NoData text={translations.campaignEditor!.productListNoMatchText} /></Box>
                                    : <>
                                        {
                                            values.value !== ''
                                            && <>
                                                <ProductBanner>
                                                    <Typography>{translations.campaignEditor!.productsSKUBannerText}</Typography>
                                                </ProductBanner>
                                                <ButtonContainer>
                                                    <Typography>{translations.campaignEditor!.productsSKUTitleText}</Typography>
                                                    <Box>
                                                        <Button
                                                            size='small'
                                                            variant='outlined'
                                                            onClick={() => resetForm()}
                                                            data-automationtestid='form-discardbutton'
                                                        >
                                                            {translations.campaignEditor!.contextSearchDiscardButtonLabel}
                                                        </Button>
                                                        <Button
                                                            size='small'
                                                            variant='contained'
                                                            onClick={submitForm}
                                                            sx={{ ml: 1 }}
                                                            data-automationtestid='form-discardbutton'
                                                            disabled={bulkImportProductList.length === 0}
                                                        >
                                                            {translations.campaignEditor!.confirm}
                                                        </Button>
                                                    </Box>
                                                </ButtonContainer>
                                            </>
                                        }
                                        <ProductList
                                            products={bulkImportProductList}
                                            type='BulkImportProducts'
                                        />
                                    </>
                            }
                            <ExampleProducts />
                        </Form>
                    );
                }}
            </Formik>
        </Box>
    );
};

export default BulkImport;
