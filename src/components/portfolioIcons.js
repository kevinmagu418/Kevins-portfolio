// Maps the icon names used in src/data/portfolio.js to MUI icons.
import PhoneIphone from '@mui/icons-material/PhoneIphone';
import Bolt from '@mui/icons-material/Bolt';
import Memory from '@mui/icons-material/Memory';
import Storage from '@mui/icons-material/Storage';
import Psychology from '@mui/icons-material/Psychology';
import TravelExplore from '@mui/icons-material/TravelExplore';
import Code from '@mui/icons-material/Code';
import Terminal from '@mui/icons-material/Terminal';
import Layers from '@mui/icons-material/Layers';
import Hub from '@mui/icons-material/Hub';
import Dns from '@mui/icons-material/Dns';
import Public from '@mui/icons-material/Public';
import Schedule from '@mui/icons-material/Schedule';
import SpaceDashboard from '@mui/icons-material/SpaceDashboard';
import Palette from '@mui/icons-material/Palette';
import Animation from '@mui/icons-material/Animation';
import Savings from '@mui/icons-material/Savings';
import AccountBalanceWallet from '@mui/icons-material/AccountBalanceWallet';
import CallSplit from '@mui/icons-material/CallSplit';
import ReceiptLong from '@mui/icons-material/ReceiptLong';
import GitHub from '@mui/icons-material/GitHub';
import OpenInNew from '@mui/icons-material/OpenInNew';

export const ICONS = {
  mobile: PhoneIphone,
  bolt: Bolt,
  chip: Memory,
  database: Storage,
  brain: Psychology,
  search: TravelExplore,
  code: Code,
  terminal: Terminal,
  layers: Layers,
  hub: Hub,
  server: Dns,
  public: Public,
  schedule: Schedule,
  dashboard: SpaceDashboard,
  palette: Palette,
  motion: Animation,
  income: Savings,
  wallet: AccountBalanceWallet,
  split: CallSplit,
  receipt: ReceiptLong,
};

// Icon for a product link, by its `kind`
export const LINK_ICONS = {
  github: GitHub,
  server: Dns,
  live: OpenInNew,
  mobile: PhoneIphone,
};

export function PortfolioIcon({ name, ...props }) {
  const Cmp = ICONS[name] || Code;
  return <Cmp {...props} />;
}

export const STATUS_STYLES = {
  live: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/30',
  info: 'bg-[var(--button)]/10 text-[var(--button)] border-[var(--button)]/30',
  dev: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30',
};
