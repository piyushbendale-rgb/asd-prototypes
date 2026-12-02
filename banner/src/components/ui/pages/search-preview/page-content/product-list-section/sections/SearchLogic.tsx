import React from 'react';
import { UserRole } from '@/enums/user-roles';
import { Product } from '@/models/PreviewProducts';
import { InfoOutlined } from '@mui/icons-material';
import Icons from '@/components/ui/common/elements/Icons';
import { useTranslation, useAppSelector, RootState } from '@/store';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { ProductSection } from '@/components/ui/common/preview-card/ProductSection';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { ContentBox, ContentKey, ContentValue, ContentValuePts, ContentValueTotal, SearchContentBox } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/Index.style';

const SearchLogic: React.FC<
    {
        product: Product;
    }
> = (
    {
        product
    }
) => {

        const { translations } = useTranslation();
        const { previewProducts: { debug } } = useAppSelector((state: RootState) => state.searchPreviewState);

        const isStrictMode = debug?.explain?.mode?.strict ?? false;
        const productsWithScoreCount = debug?.explain?.results?.filter(r => r.score).length;

        const flattenProductExplain = (explain: { [key: string]: any }) => {
            const ret: any = [];
            const addDetail = (detail: { [key: string]: any }[]) => {
                detail?.forEach((spec) => {
                    if (spec.detail instanceof Array && spec.detail.length > 0) addDetail(spec.detail);
                    else ret.push(spec);
                });
            };
            addDetail(explain.detail);
            return ret;
        };

        const allFlatScoreKeys: string[] = (debug?.explain?.results?.reduce((all, res) => {
            return all.concat(res.score ? flattenProductExplain(res.score).map((s: { key: string, score: number }) => s.key) : []);
        }, []) ?? []).filter((value: string, index: number, self: string[]) => self.indexOf(value) === index);

        const flatScores: { key: string, score: number }[] = flattenProductExplain(product.explain?.score ?? {});
        const filledFlatScores = allFlatScoreKeys.map(key => {
            const similarScores = flatScores.filter(s => s.key === key);
            const combinedScore = similarScores.reduce((total, score) => total + score.score, 0);
            return { key, score: combinedScore, count: similarScores.length };
        });

        return (
            <SecuredRoleBasedAccess
                orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                fallback={
                    <>
                        {productsWithScoreCount > 0 &&
                            <ProductSection
                                title={translations.searchPreview!.searchLogicLabel}
                            >
                                {React.Children.toArray(filledFlatScores.map((spec) => {
                                    return (
                                        <>
                                            {spec.key === 'terms' ?
                                                <ContentBox>
                                                    <Icons.CheckCircleOutline fontSize='small' />
                                                    <ContentKey>
                                                        {isStrictMode
                                                            ? translations.searchPreview!.allQueryTermsFoundText
                                                            : translations.searchPreview!.queryTermsFoundText
                                                                .replace('__terms__', `${product.explain?.terms ?? 0}`)
                                                                .replace('__totalTerms__', `${product.explain?.queryTerms ?? 0}`)
                                                        }
                                                    </ContentKey>
                                                </ContentBox> :
                                                <ContentBox>
                                                    {spec.score ?
                                                        <Icons.CheckCircleOutline fontSize='small' />
                                                        : <Icons.RemoveCircleOutline fontSize='small' />
                                                    }
                                                    <ContentKey>
                                                        {debug.explain?.legend?.score?.[spec.key]?.label ?? ''}
                                                    </ContentKey>
                                                </ContentBox>
                                            }
                                        </>
                                    );
                                }))}
                            </ProductSection>
                        }
                    </>
                }
            >
                <>
                    {productsWithScoreCount > 0 && !isStrictMode &&
                        <ProductSection
                            title={translations.searchPreview!.queryTermsFoundLabel}
                        >
                            <ContentBox>
                                <ContentKey>
                                    {`${product.explain?.terms ?? 0} out of ${debug.explain?.queryTerms ?? 0}`}
                                </ContentKey>
                            </ContentBox>
                        </ProductSection>
                    }

                    {productsWithScoreCount > 0 &&
                        <ProductSection
                            title={translations.searchPreview!.searchLogicLabel}
                        >
                            {React.Children.toArray(filledFlatScores.map((spec) => {
                                return (
                                    <SearchContentBox>
                                        <Tooltip
                                            title={debug.explain.legend.score[spec.key]?.desc}
                                            placement='bottom'
                                        >
                                            <InfoOutlined sx={{ width: '15px', mr: '4px' }} />
                                        </Tooltip>
                                        <ContentValue sx={{ textAlign: 'left', flexGrow: 1 }}>
                                            {debug.explain.legend.score[spec.key]?.label}
                                        </ContentValue>
                                        <ContentValuePts>
                                            {spec.count > 1 ? `x ${spec.count} = ` : ''}
                                            {spec.score || 0} pts
                                        </ContentValuePts>
                                    </SearchContentBox>
                                );
                            }))}
                            <ContentBox>
                                <ContentKey>
                                    <b>{translations.searchPreview!.totalPointsLabel}</b>
                                </ContentKey>
                                <ContentValueTotal>
                                    {`${product.explain?.score?.score ?? 0} pts`}
                                </ContentValueTotal>
                            </ContentBox>
                        </ProductSection>
                    }
                </>
            </SecuredRoleBasedAccess>
        );
    };

export default SearchLogic;
