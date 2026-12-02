import { useState } from 'react';
import { useTranslation } from '@/store';
import { Campaign } from '@/models/Campaign';
import { TextareaAutosize } from '@mui/material';
import { FormikHelpers, FormikValues } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import { Note } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/HtmlTab.style';
import { FormControl } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/VideoTab.style';

const HtmlTab: React.FC<
    {
        values: FormikValues;
        setFieldValue: FormikHelpers<Campaign['contents'][0]>['setFieldValue'];
    }
> = (
    {
        values,
        setFieldValue,
    }
) => {
        const { translations } = useTranslation();
        const [noteOpen, setNoteOpen] = useState(true);
        return (
            <div>
                {
                    noteOpen
                    && <Note>
                        <Icons.Close onClick={() => setNoteOpen(false)} />
                        {translations.campaignEditor!.bannerFormHTMLNoteTitle}
                        <ul>
                            {translations.campaignEditor!.bannerFormHTMLNoteDescription.split('\n')
                                .map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </Note>
                }

                <FormControl>
                    <label>{translations.campaignEditor!.bannerFormHTMLCustomTitle}</label>
                    <TextareaAutosize
                        name='html'
                        minRows={8}
                        value={values.html}
                        placeholder={translations.campaignEditor!.bannerFormHTMLCustomPlaceholder}
                        onChange={(e) => setFieldValue('html', e.target.value)}
                    />
                </FormControl>
            </div>
        );
    };

export default HtmlTab;
