import Image from 'next/image';
import router from 'next/router';
import { useState } from 'react';
import { UserRole } from '@/enums/user-roles';
import { ProductFilter } from '@/models/ProductFilter';
import Box from '@/components/ui/common/elements/layout/Box';
import Switch from '@/components/ui/common/elements/input/Switch';
import { SupplementalFeedType } from '@/enums/supplemental-feed-type';
import ActionButton from '@/components/ui/common/action-button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import MenuAction from '@/components/ui/pages/data-connectors/data-sources/MenuAction';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { getProductFiltersAction, updateProductFilterAction } from '@/store/product-filters/action';
import { supplementalFeedTypes } from '@/components/ui/pages/data-connectors/data-sources/constants';
import { Connectors } from '@/components/ui/pages/data-connectors/data-sources/style/SupplementalListItem.style';

const SupplementalListItem = () => {
    const { productFilters } = useAppSelector((state: RootState) => state.productFiltersState);
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const handleSubmit = async (formData: ProductFilter) => {
        try {
            setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(formData.id ?? 0));
            await appDispatch(updateProductFilterAction(formData.id ?? 0, { ...formData }));
        } catch (error) {
            appDispatch(getProductFiltersAction());
        } finally {
            setLoadingIds(prevLoadingIds => {
                const newLoadingIds = new Set<number>(prevLoadingIds);
                newLoadingIds.delete(formData.id ?? 0);
                return newLoadingIds;
            });
        }
    };

    return (
        <>
            {
                productFilters.filter((record: ProductFilter) => record.class === 'ExternalFields').map((record: ProductFilter) => {
                    return (
                        <Connectors key={record.id}>
                            <Box>
                                <Box
                                    onClick={() => router.push(`/data-connectors/data-sources/supplemental-feed?id=${record.id}`)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <Image
                                        src={supplementalFeedTypes[record.config.type as SupplementalFeedType]}
                                        alt={translations.dataSources!.dataSourcesListSupplementalTitle} />
                                </Box>
                                <Box sx={{ minWidth: '150px' }}>
                                    <Typography>
                                        <ActionButton
                                            onClick={() => router.push(`/data-connectors/data-sources/supplemental-feed?id=${record.id}`)}
                                        >
                                            {translations.dataSources!.dataSourcesListSupplementalTitle}
                                        </ActionButton>
                                    </Typography>
                                    <Typography>{translations.dataSources!.dataSourcesListSupplementalSubtitle}</Typography>
                                </Box>
                                <Box>
                                    <Typography>{translations.dataSources!.dataSourcesListSupplementalIDTitle}</Typography>
                                    <Typography>{record.id}</Typography>
                                </Box>
                            </Box>
                            <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                                <Box>
                                    <Switch
                                        label={translations.dataSources!.dataSourcesListSupplementalCheckboxLabel}
                                        isLoading={loadingIds.has(record?.id ?? 0)}
                                        checked={record.enabled}
                                        onClick={() => handleSubmit({ ...record, enabled: !record.enabled })}
                                    />
                                    <MenuAction recordId={record.id ?? 0} />
                                </Box>
                            </SecuredRoleBasedAccess>
                        </Connectors>
                    );
                })
            }
        </>
    );
};

export default SupplementalListItem;
