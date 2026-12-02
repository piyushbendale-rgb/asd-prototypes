import { useRouter } from 'next/router';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { Link } from '@/components/ui/application/nav/SecondaryNavMenuItems/asklo/styles/Index.style';

const ASKLO_ROUTE = '/asklo';

const Asklo = () => {
    const router = useRouter();
    const { translations } = useTranslation();

    return (
        <Tooltip
            title={translations.navigation!.asklo}
            enterNextDelay={500}
            placement="right"
            PopperProps={{
                modifiers: [{ name: 'offset', options: { offset: [0, -30] } }],
            }}
        >
            <Box>
                <Link
                    isActive={router.pathname === ASKLO_ROUTE}
                    href={ASKLO_ROUTE}
                >
                    <Icons.AskloLogo />
                </Link>
            </Box>
        </Tooltip>
    );
};

export default Asklo;
