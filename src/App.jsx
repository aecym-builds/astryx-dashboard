import {AppShell} from '@astryxdesign/core/AppShell';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {Card} from '@astryxdesign/core/Card';
import {Grid} from '@astryxdesign/core/Grid';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Badge} from '@astryxdesign/core/Badge';
import {Icon} from '@astryxdesign/core/Icon';
import {VisuallyHidden} from '@astryxdesign/core/VisuallyHidden';
import {NavIcon} from '@astryxdesign/core/NavIcon';
import {
  SideNav,
  SideNavHeading,
  SideNavItem,
  SideNavSection,
} from '@astryxdesign/core/SideNav';
import {Table, pixel, proportional} from '@astryxdesign/core/Table';
import {
  ArrowPathIcon,
  ArrowTrendingDownIcon,
  ArrowTrendingUpIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  FolderIcon,
  HomeIcon,
  PlusIcon,
  RocketLaunchIcon,
  ServerStackIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';

// ============= DATA =============

const stats = [
  {
    label: 'Deployments today',
    value: '24',
    delta: '+6',
    direction: 'up',
    context: 'vs. yesterday',
  },
  {
    label: 'Success rate',
    value: '96.8%',
    delta: '+1.2%',
    direction: 'up',
    context: 'from last week',
  },
  {
    label: 'Failed builds',
    value: '3',
    delta: '-2',
    direction: 'down',
    context: 'from yesterday',
  },
  {
    label: 'Avg. build time',
    value: '4m 12s',
    delta: '-38s',
    direction: 'down',
    context: 'from last week',
  },
];

const statusVariant = {
  Live: 'success',
  Deploying: 'info',
  Failed: 'error',
  'Rolled back': 'neutral',
};

const deployments = [
  {
    id: 'dep-1042',
    service: 'api-gateway',
    environment: 'Production',
    status: 'Live',
    branch: 'main',
    duration: '3m 42s',
    deployed: '2 min ago',
  },
  {
    id: 'dep-1041',
    service: 'checkout-web',
    environment: 'Production',
    status: 'Deploying',
    branch: 'release/2.14',
    duration: '1m 06s',
    deployed: '5 min ago',
  },
  {
    id: 'dep-1040',
    service: 'billing-worker',
    environment: 'Staging',
    status: 'Live',
    branch: 'main',
    duration: '2m 18s',
    deployed: '18 min ago',
  },
  {
    id: 'dep-1039',
    service: 'search-indexer',
    environment: 'Production',
    status: 'Failed',
    branch: 'feat/typo-tolerance',
    duration: '4m 51s',
    deployed: '34 min ago',
  },
  {
    id: 'dep-1038',
    service: 'notification-service',
    environment: 'Staging',
    status: 'Live',
    branch: 'main',
    duration: '1m 54s',
    deployed: '1 hr ago',
  },
  {
    id: 'dep-1037',
    service: 'internal-admin',
    environment: 'Preview',
    status: 'Rolled back',
    branch: 'feat/new-nav',
    duration: '5m 27s',
    deployed: '2 hrs ago',
  },
  {
    id: 'dep-1036',
    service: 'api-gateway',
    environment: 'Staging',
    status: 'Live',
    branch: 'feat/rate-limits',
    duration: '3m 05s',
    deployed: '3 hrs ago',
  },
  {
    id: 'dep-1035',
    service: 'recommendations',
    environment: 'Production',
    status: 'Live',
    branch: 'main',
    duration: '6m 12s',
    deployed: '4 hrs ago',
  },
];

const columns = [
  {
    key: 'service',
    header: 'Service',
    width: proportional(2),
    renderCell: row => <Link href="#">{row.service}</Link>,
  },
  {
    key: 'environment',
    header: 'Environment',
    width: pixel(140),
    renderCell: row => <Text weight="medium">{row.environment}</Text>,
  },
  {
    key: 'status',
    header: 'Status',
    width: pixel(130),
    renderCell: row => (
      <Badge label={row.status} variant={statusVariant[row.status]} />
    ),
  },
  {
    key: 'branch',
    header: 'Branch',
    width: proportional(2),
    renderCell: row => <Text type="code">{row.branch}</Text>,
  },
  {
    key: 'duration',
    header: 'Duration',
    width: pixel(110),
    renderCell: row => <Text hasTabularNumbers>{row.duration}</Text>,
  },
  {
    key: 'deployed',
    header: 'Deployed',
    width: pixel(120),
    renderCell: row => <Text color="secondary">{row.deployed}</Text>,
  },
];

// ============= PARTS =============

function StatCard({label, value, delta, direction, context}) {
  return (
    <Card>
      <VStack gap={2}>
        <Text type="supporting" color="secondary">
          {label}
        </Text>
        <Text type="display-3" hasTabularNumbers>
          {value}
        </Text>
        <HStack gap={1} vAlign="center">
          <Icon
            icon={direction === 'up' ? ArrowTrendingUpIcon : ArrowTrendingDownIcon}
            size="sm"
            color={direction === 'up' ? 'accent' : 'secondary'}
          />
          <Text type="supporting" weight="medium">
            {delta}
            <VisuallyHidden>
              {direction === 'up' ? ' increase' : ' decrease'} {context}
            </VisuallyHidden>
          </Text>
        </HStack>
      </VStack>
    </Card>
  );
}

function Sidebar() {
  return (
    <SideNav
      header={
        <SideNavHeading
          icon={<NavIcon icon={<Icon icon={RocketLaunchIcon} size="sm" />} />}
          heading="Shipyard"
          headingHref="#"
        />
      }>
      <SideNavSection title="Main" isHeaderHidden>
        <SideNavItem label="Overview" icon={ChartBarIcon} href="#" />
        <SideNavItem
          label="Deployments"
          icon={RocketLaunchIcon}
          isSelected
          href="#"
        />
        <SideNavItem label="Environments" icon={ServerStackIcon} href="#" />
        <SideNavItem label="Logs" icon={DocumentTextIcon} href="#" />
      </SideNavSection>
      <SideNavSection title="Workspace">
        <SideNavItem label="Projects" icon={FolderIcon} href="#" />
        <SideNavItem label="Team" icon={UsersIcon} href="#" />
        <SideNavItem label="Settings" icon={Cog6ToothIcon} href="#" />
      </SideNavSection>
    </SideNav>
  );
}

// ============= PAGE =============

export default function App() {
  return (
    <AppShell contentPadding={6} sideNav={<Sidebar />}>
      <VStack gap={6}>
        <HStack hAlign="between" vAlign="center" gap={4} wrap="wrap">
          <VStack gap={1}>
            <Heading level={1}>Deployments</Heading>
            <Text color="secondary">
              Track recent releases across every environment.
            </Text>
          </VStack>
          <HStack gap={2}>
            <Button
              label="Refresh"
              variant="secondary"
              icon={<Icon icon={ArrowPathIcon} size="sm" />}
            />
            <Button
              label="New deployment"
              variant="primary"
              icon={<Icon icon={PlusIcon} size="sm" />}
            />
          </HStack>
        </HStack>

        <Grid columns={{minWidth: 220, max: 4, repeat: 'fit'}} gap={4}>
          {stats.map(stat => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </Grid>

        <Card>
          <HStack
            hAlign="between"
            vAlign="center"
            paddingBlockEnd={4}
            gap={4}>
            <VStack gap={1}>
              <Heading level={4} accessibilityLevel={3}>
                Recent deployments
              </Heading>
              <Text type="supporting" color="secondary">
                {deployments.length} deploys in the last 24 hours
              </Text>
            </VStack>
            <Link href="#">View all</Link>
          </HStack>
          <Table
            data={deployments}
            columns={columns}
            idKey="id"
            density="compact"
            dividers="rows"
            hasHover
          />
        </Card>
      </VStack>
    </AppShell>
  );
}
