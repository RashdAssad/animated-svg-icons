import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

// Icon Component Interface
interface IconProps {
    isAnimating: boolean;
}

// Heart Icon
const HeartIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-pulse' : ''}
    >
        <path 
            d="M50 85 L20 55 C10 45 10 30 20 20 C30 10 45 10 50 20 C55 10 70 10 80 20 C90 30 90 45 80 55 Z"
            fill={isAnimating ? '#ef4444' : 'none'}
            stroke="currentColor"
            strokeWidth="3"
        />
    </svg>
);

// Menu Icon (Hamburger)
const MenuIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-spin' : ''}
    >
        <line x1="20" y1="30" x2="80" y2="30" stroke="currentColor" strokeWidth="3"/>
        <line x1="20" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="3"/>
        <line x1="20" y1="70" x2="80" y2="70" stroke="currentColor" strokeWidth="3"/>
    </svg>
);

// Bell Icon (Notifications)
const BellIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-shake' : ''}
    >
        <path 
            d="M50 20 L50 25 M35 75 L65 75 M50 75 L50 85 C50 88 48 90 45 90 C42 90 40 88 40 85 L40 75"
            stroke="currentColor"
            strokeWidth="3"
        />
        <path 
            d="M50 25 C35 25 30 35 30 50 L30 65 C30 68 28 70 25 72 L75 72 C72 70 70 68 70 65 L70 50 C70 35 65 25 50 25 Z"
            stroke="currentColor"
            strokeWidth="3"
        />
    </svg>
);

// Search Icon
const SearchIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-bounce' : ''}
    >
        <circle cx="40" cy="40" r="20" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="55" y1="55" x2="75" y2="75" stroke="currentColor" strokeWidth="3"/>
    </svg>
);

// Settings Icon (Gear)
const SettingsIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-spin' : ''}
    >
        <circle cx="50" cy="50" r="12" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path 
            d="M50 20 L50 30 M50 70 L50 80 M20 50 L30 50 M70 50 L80 50 M30 30 L35 35 M65 65 L70 70 M70 30 L65 35 M35 65 L30 70"
            stroke="currentColor"
            strokeWidth="3"
        />
    </svg>
);

// Shopping Cart Icon
const CartIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-bounce' : ''}
    >
        <circle cx="35" cy="85" r="5" stroke="currentColor" strokeWidth="3" fill="none"/>
        <circle cx="70" cy="85" r="5" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path 
            d="M20 20 L30 20 L40 65 L75 65 L80 35 L35 35"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
        />
    </svg>
);

// User Profile Icon
const UserIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-scale' : ''}
    >
        <circle cx="50" cy="35" r="15" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path 
            d="M25 80 C25 65 35 55 50 55 C65 55 75 65 75 80"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
        />
    </svg>
);

// Lock Icon
const LockIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-shake' : ''}
    >
        <rect x="30" y="50" width="40" height="35" rx="5" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path 
            d="M35 50 L35 35 C35 25 40 20 50 20 C60 20 65 25 65 35 L65 50"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
        />
        <circle cx="50" cy="67" r="5" fill="currentColor"/>
    </svg>
);

// Download Icon
const DownloadIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-bounce' : ''}
    >
        <line x1="50" y1="20" x2="50" y2="65" stroke="currentColor" strokeWidth="3"/>
        <polyline points="35,50 50,65 65,50" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="25" y1="80" x2="75" y2="80" stroke="currentColor" strokeWidth="3"/>
    </svg>
);

// Upload Icon
const UploadIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-bounce' : ''}
    >
        <line x1="50" y1="65" x2="50" y2="20" stroke="currentColor" strokeWidth="3"/>
        <polyline points="35,35 50,20 65,35" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="25" y1="80" x2="75" y2="80" stroke="currentColor" strokeWidth="3"/>
    </svg>
);

// Star Icon
const StarIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-pulse' : ''}
    >
        <path 
            d="M50 15 L58 40 L85 40 L63 55 L70 80 L50 65 L30 80 L37 55 L15 40 L42 40 Z"
            stroke="currentColor"
            strokeWidth="3"
            fill={isAnimating ? '#fbbf24' : 'none'}
        />
    </svg>
);

// Mail Icon
const MailIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-flip' : ''}
    >
        <rect x="20" y="30" width="60" height="40" rx="5" stroke="currentColor" strokeWidth="3" fill="none"/>
        <polyline points="20,35 50,55 80,35" stroke="currentColor" strokeWidth="3" fill="none"/>
    </svg>
);

// Trash Icon
const TrashIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-shake' : ''}
    >
        <path d="M30 30 L30 80 C30 85 35 90 40 90 L60 90 C65 90 70 85 70 80 L70 30" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="25" y1="30" x2="75" y2="30" stroke="currentColor" strokeWidth="3"/>
        <path d="M40 30 L40 20 L60 20 L60 30" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="42" y1="40" x2="42" y2="75" stroke="currentColor" strokeWidth="2"/>
        <line x1="50" y1="40" x2="50" y2="75" stroke="currentColor" strokeWidth="2"/>
        <line x1="58" y1="40" x2="58" y2="75" stroke="currentColor" strokeWidth="2"/>
    </svg>
);

// Check Icon
const CheckIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-scale' : ''}
    >
        <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="3" fill="none"/>
        <polyline points="35,50 45,60 65,40" stroke="currentColor" strokeWidth="3" fill="none"/>
    </svg>
);

// Close Icon
const CloseIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-spin' : ''}
    >
        <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="35" y1="35" x2="65" y2="65" stroke="currentColor" strokeWidth="3"/>
        <line x1="65" y1="35" x2="35" y2="65" stroke="currentColor" strokeWidth="3"/>
    </svg>
);

// Plus Icon
const PlusIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-scale' : ''}
    >
        <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="50" y1="30" x2="50" y2="70" stroke="currentColor" strokeWidth="3"/>
        <line x1="30" y1="50" x2="70" y2="50" stroke="currentColor" strokeWidth="3"/>
    </svg>
);

// Edit Icon
const EditIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-bounce' : ''}
    >
        <path d="M20 80 L40 80 L75 45 L65 35 L30 70 L30 80 L20 80" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path d="M65 35 L75 25 L85 35 L75 45 Z" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="60" y1="50" x2="70" y2="40" stroke="currentColor" strokeWidth="2"/>
    </svg>
);

// Link Icon
const LinkIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-flip' : ''}
    >
        <path d="M40 30 L30 30 C20 30 15 35 15 45 C15 55 20 60 30 60 L40 60" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path d="M60 30 L70 30 C80 30 85 35 85 45 C85 55 80 60 70 60 L60 60" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="35" y1="45" x2="65" y2="45" stroke="currentColor" strokeWidth="3"/>
    </svg>
);

// Copy Icon
const CopyIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-pulse' : ''}
    >
        <rect x="25" y="25" width="40" height="50" rx="5" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path d="M35 25 L35 20 C35 17 37 15 40 15 L70 15 C73 15 75 17 75 20 L75 60 C75 63 73 65 70 65 L65 65" stroke="currentColor" strokeWidth="3" fill="none"/>
    </svg>
);

// Flag Icon
const FlagIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-shake' : ''}
    >
        <line x1="25" y1="20" x2="25" y2="85" stroke="currentColor" strokeWidth="3"/>
        <path d="M25 20 L70 20 L60 35 L70 50 L25 50 Z" stroke="currentColor" strokeWidth="3" fill="none"/>
    </svg>
);

// Clock Icon
const ClockIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-spin' : ''}
    >
        <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="50" y1="50" x2="50" y2="25" stroke="currentColor" strokeWidth="3"/>
        <line x1="50" y1="50" x2="65" y2="50" stroke="currentColor" strokeWidth="3"/>
        <circle cx="50" cy="50" r="3" fill="currentColor"/>
    </svg>
);

// Calendar Icon
const CalendarIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-flip' : ''}
    >
        <rect x="20" y="30" width="60" height="55" rx="5" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="20" y1="45" x2="80" y2="45" stroke="currentColor" strokeWidth="3"/>
        <line x1="35" y1="20" x2="35" y2="35" stroke="currentColor" strokeWidth="3"/>
        <line x1="65" y1="20" x2="65" y2="35" stroke="currentColor" strokeWidth="3"/>
        <circle cx="35" cy="60" r="3" fill="currentColor"/>
        <circle cx="50" cy="60" r="3" fill="currentColor"/>
        <circle cx="65" cy="60" r="3" fill="currentColor"/>
        <circle cx="35" cy="72" r="3" fill="currentColor"/>
        <circle cx="50" cy="72" r="3" fill="currentColor"/>
    </svg>
);

// Filter Icon
const FilterIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-bounce' : ''}
    >
        <path d="M20 25 L80 25 L55 55 L55 80 L45 85 L45 55 Z" stroke="currentColor" strokeWidth="3" fill="none"/>
    </svg>
);

// Share Icon
const ShareIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-pulse' : ''}
    >
        <circle cx="70" cy="30" r="12" stroke="currentColor" strokeWidth="3" fill="none"/>
        <circle cx="30" cy="50" r="12" stroke="currentColor" strokeWidth="3" fill="none"/>
        <circle cx="70" cy="70" r="12" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="41" y1="45" x2="59" y2="35" stroke="currentColor" strokeWidth="3"/>
        <line x1="41" y1="55" x2="59" y2="65" stroke="currentColor" strokeWidth="3"/>
    </svg>
);

// Folder Icon
const FolderIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-bounce' : ''}
    >
        <path d="M20 35 L20 75 C20 78 22 80 25 80 L75 80 C78 80 80 78 80 75 L80 40 C80 37 78 35 75 35 L50 35 L45 25 L25 25 C22 25 20 27 20 30 Z" stroke="currentColor" strokeWidth="3" fill="none"/>
    </svg>
);

// Image Icon
const ImageIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-scale' : ''}
    >
        <rect x="20" y="25" width="60" height="50" rx="5" stroke="currentColor" strokeWidth="3" fill="none"/>
        <circle cx="35" cy="40" r="7" stroke="currentColor" strokeWidth="2" fill="none"/>
        <polyline points="20,60 35,45 50,55 65,40 80,50 80,75 20,75" stroke="currentColor" strokeWidth="3" fill="none"/>
    </svg>
);

// Video Icon
const VideoIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-pulse' : ''}
    >
        <rect x="20" y="30" width="50" height="40" rx="5" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path d="M70 40 L85 30 L85 70 L70 60 Z" stroke="currentColor" strokeWidth="3" fill="none"/>
    </svg>
);

// Mic Icon
const MicIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-shake' : ''}
    >
        <rect x="42" y="20" width="16" height="30" rx="8" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path d="M30 45 C30 55 38 65 50 65 C62 65 70 55 70 45" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="50" y1="65" x2="50" y2="80" stroke="currentColor" strokeWidth="3"/>
        <line x1="38" y1="80" x2="62" y2="80" stroke="currentColor" strokeWidth="3"/>
    </svg>
);

// Camera Icon
const CameraIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-flip' : ''}
    >
        <rect x="20" y="35" width="60" height="45" rx="5" stroke="currentColor" strokeWidth="3" fill="none"/>
        <circle cx="50" cy="57" r="15" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path d="M40 35 L45 25 L55 25 L60 35" stroke="currentColor" strokeWidth="3" fill="none"/>
        <circle cx="70" cy="45" r="3" fill="currentColor"/>
    </svg>
);

// Globe Icon
const GlobeIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-spin' : ''}
    >
        <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="3" fill="none"/>
        <ellipse cx="50" cy="50" rx="15" ry="30" stroke="currentColor" strokeWidth="2" fill="none"/>
        <line x1="20" y1="50" x2="80" y2="50" stroke="currentColor" strokeWidth="2"/>
        <path d="M35 30 Q50 35 65 30" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M35 70 Q50 65 65 70" stroke="currentColor" strokeWidth="2" fill="none"/>
    </svg>
);

// Bookmark Icon
const BookmarkIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-pulse' : ''}
    >
        <path d="M30 20 L30 85 L50 70 L70 85 L70 20 Z" stroke="currentColor" strokeWidth="3" fill="none"/>
    </svg>
);

// Tag Icon
const TagIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-shake' : ''}
    >
        <path d="M25 40 L40 25 L75 25 L75 60 L50 85 L25 60 Z" stroke="currentColor" strokeWidth="3" fill="none"/>
        <circle cx="55" cy="40" r="5" fill="currentColor"/>
        <line x1="45" y1="50" x2="50" y2="55" stroke="currentColor" strokeWidth="2"/>
    </svg>
);

// Eye Icon
const EyeIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-scale' : ''}
    >
        <path d="M15 50 Q50 20 85 50 Q50 80 15 50" stroke="currentColor" strokeWidth="3" fill="none"/>
        <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="3" fill="none"/>
        <circle cx="50" cy="50" r="7" fill="currentColor"/>
    </svg>
);

// Lightning Icon
const LightningIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-bounce' : ''}
    >
        <path d="M55 15 L30 50 L45 50 L40 85 L70 45 L55 45 Z" stroke="currentColor" strokeWidth="3" fill="none"/>
    </svg>
);

// Gift Icon
const GiftIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-pulse' : ''}
    >
        <rect x="25" y="45" width="50" height="40" stroke="currentColor" strokeWidth="3" fill="none"/>
        <rect x="20" y="35" width="60" height="15" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="50" y1="35" x2="50" y2="85" stroke="currentColor" strokeWidth="3"/>
        <path d="M40 35 C40 25 35 20 30 25 C25 30 30 35 40 35" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M60 35 C60 25 65 20 70 25 C75 30 70 35 60 35" stroke="currentColor" strokeWidth="2" fill="none"/>
    </svg>
);

// Trophy Icon
const TrophyIcon: React.FC<IconProps> = ({ isAnimating }) => (
    <svg 
        viewBox="0 0 100 100" 
        className={isAnimating ? 'animate-scale' : ''}
    >
        <path d="M35 30 L35 45 C35 55 40 60 50 60 C60 60 65 55 65 45 L65 30" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="30" y1="30" x2="70" y2="30" stroke="currentColor" strokeWidth="3"/>
        <path d="M30 30 L25 30 C20 30 18 35 20 40 L25 45" stroke="currentColor" strokeWidth="3" fill="none"/>
        <path d="M70 30 L75 30 C80 30 82 35 80 40 L75 45" stroke="currentColor" strokeWidth="3" fill="none"/>
        <line x1="50" y1="60" x2="50" y2="75" stroke="currentColor" strokeWidth="3"/>
        <line x1="40" y1="75" x2="60" y2="75" stroke="currentColor" strokeWidth="3"/>
    </svg>
);

// Icon Data
interface IconData {
    id: number;
    name: string;
    component: React.FC<IconProps>;
    useCase: string;
    state: string;
}

const iconsList: IconData[] = [
    {
        id: 1,
        name: "Heart",
        component: HeartIcon,
        useCase: "Like buttons, favorites, wishlists, and expressing appreciation",
        state: "Idle"
    },
    {
        id: 2,
        name: "Menu",
        component: MenuIcon,
        useCase: "Navigation toggles, mobile menus, and hamburger buttons",
        state: "Idle"
    },
    {
        id: 3,
        name: "Bell",
        component: BellIcon,
        useCase: "Notifications, alerts, reminders, and system messages",
        state: "Idle"
    },
    {
        id: 4,
        name: "Search",
        component: SearchIcon,
        useCase: "Search bars, find functionality, and content discovery",
        state: "Idle"
    },
    {
        id: 5,
        name: "Settings",
        component: SettingsIcon,
        useCase: "Configuration menus, preferences, and system settings",
        state: "Idle"
    },
    {
        id: 6,
        name: "Cart",
        component: CartIcon,
        useCase: "E-commerce, shopping baskets, and checkout processes",
        state: "Idle"
    },
    {
        id: 7,
        name: "User",
        component: UserIcon,
        useCase: "Profile pages, account settings, and user authentication",
        state: "Idle"
    },
    {
        id: 8,
        name: "Lock",
        component: LockIcon,
        useCase: "Security features, password fields, and private content",
        state: "Idle"
    },
    {
        id: 9,
        name: "Download",
        component: DownloadIcon,
        useCase: "File downloads, saving content, and export functions",
        state: "Idle"
    },
    {
        id: 10,
        name: "Upload",
        component: UploadIcon,
        useCase: "File uploads, import functions, and content submission",
        state: "Idle"
    },
    {
        id: 11,
        name: "Star",
        component: StarIcon,
        useCase: "Ratings, favorites, featured content, and reviews",
        state: "Idle"
    },
    {
        id: 12,
        name: "Mail",
        component: MailIcon,
        useCase: "Email actions, messages, contact forms, and communication",
        state: "Idle"
    },
    {
        id: 13,
        name: "Trash",
        component: TrashIcon,
        useCase: "Delete actions, remove items, discard content, and permanent deletion",
        state: "Idle"
    },
    {
        id: 14,
        name: "Check",
        component: CheckIcon,
        useCase: "Success confirmations, completed tasks, approvals, and verification",
        state: "Idle"
    },
    {
        id: 15,
        name: "Close",
        component: CloseIcon,
        useCase: "Close modals, cancel actions, dismiss notifications, and exit views",
        state: "Idle"
    },
    {
        id: 16,
        name: "Plus",
        component: PlusIcon,
        useCase: "Add new items, create content, expand sections, and increment values",
        state: "Idle"
    },
    {
        id: 17,
        name: "Edit",
        component: EditIcon,
        useCase: "Edit content, modify settings, update information, and change data",
        state: "Idle"
    },
    {
        id: 18,
        name: "Link",
        component: LinkIcon,
        useCase: "Create links, connect resources, share URLs, and establish connections",
        state: "Idle"
    },
    {
        id: 19,
        name: "Copy",
        component: CopyIcon,
        useCase: "Copy text, duplicate items, clone objects, and clipboard operations",
        state: "Idle"
    },
    {
        id: 20,
        name: "Flag",
        component: FlagIcon,
        useCase: "Mark items, report content, set priorities, and create bookmarks",
        state: "Idle"
    },
    {
        id: 21,
        name: "Clock",
        component: ClockIcon,
        useCase: "Time tracking, schedules, deadlines, history, and temporal data",
        state: "Idle"
    },
    {
        id: 22,
        name: "Calendar",
        component: CalendarIcon,
        useCase: "Date pickers, event scheduling, appointments, and time management",
        state: "Idle"
    },
    {
        id: 23,
        name: "Filter",
        component: FilterIcon,
        useCase: "Data filtering, search refinement, sorting options, and view customization",
        state: "Idle"
    },
    {
        id: 24,
        name: "Share",
        component: ShareIcon,
        useCase: "Share content, social media, distribution, and collaboration features",
        state: "Idle"
    },
    {
        id: 25,
        name: "Folder",
        component: FolderIcon,
        useCase: "File organization, directories, collections, and hierarchical structure",
        state: "Idle"
    },
    {
        id: 26,
        name: "Image",
        component: ImageIcon,
        useCase: "Photo galleries, image uploads, media content, and visual assets",
        state: "Idle"
    },
    {
        id: 27,
        name: "Video",
        component: VideoIcon,
        useCase: "Video content, media players, streaming, and video controls",
        state: "Idle"
    },
    {
        id: 28,
        name: "Mic",
        component: MicIcon,
        useCase: "Voice recording, audio input, speech recognition, and voice commands",
        state: "Idle"
    },
    {
        id: 29,
        name: "Camera",
        component: CameraIcon,
        useCase: "Photo capture, image upload, profile pictures, and media input",
        state: "Idle"
    },
    {
        id: 30,
        name: "Globe",
        component: GlobeIcon,
        useCase: "Language selection, internationalization, world maps, and global settings",
        state: "Idle"
    },
    {
        id: 31,
        name: "Bookmark",
        component: BookmarkIcon,
        useCase: "Save for later, favorites, reading lists, and content collections",
        state: "Idle"
    },
    {
        id: 32,
        name: "Tag",
        component: TagIcon,
        useCase: "Labels, categories, keywords, metadata, and content organization",
        state: "Idle"
    },
    {
        id: 33,
        name: "Eye",
        component: EyeIcon,
        useCase: "View content, visibility toggle, preview, and show/hide password",
        state: "Idle"
    },
    {
        id: 34,
        name: "Lightning",
        component: LightningIcon,
        useCase: "Fast actions, power features, premium content, and quick access",
        state: "Idle"
    },
    {
        id: 35,
        name: "Gift",
        component: GiftIcon,
        useCase: "Rewards, promotions, special offers, bonuses, and giveaways",
        state: "Idle"
    },
    {
        id: 36,
        name: "Trophy",
        component: TrophyIcon,
        useCase: "Achievements, awards, winners, leaderboards, and gamification",
        state: "Idle"
    }
];

// Main App Component
const App: React.FC = () => {
    const [icons, setIcons] = useState<IconData[]>(iconsList);
    const [animatingId, setAnimatingId] = useState<number | null>(null);

    const handleIconClick = (id: number) => {
        setAnimatingId(id);
        
        // Update state
        setIcons(prevIcons => 
            prevIcons.map(icon => 
                icon.id === id 
                    ? { ...icon, state: "Active" }
                    : icon
            )
        );

        // Reset after animation
        setTimeout(() => {
            setAnimatingId(null);
            setIcons(prevIcons => 
                prevIcons.map(icon => 
                    icon.id === id 
                        ? { ...icon, state: "Idle" }
                        : icon
                )
            );
        }, 1000);
    };

    return (
        <div className="container">
            <header className="header">
                <h1>Animated SVG Icons Gallery</h1>
                <p>Click on any icon to see its animation and explore suggested use cases</p>
            </header>
            
            <div className="icons-grid">
                {icons.map((icon) => {
                    const IconComponent = icon.component;
                    return (
                        <div 
                            key={icon.id}
                            className="icon-card"
                            onClick={() => handleIconClick(icon.id)}
                        >
                            <div className="icon-wrapper">
                                <IconComponent isAnimating={animatingId === icon.id} />
                            </div>
                            <div className="icon-info">
                                <h3>{icon.name}</h3>
                                <p>{icon.useCase}</p>
                                <div className="state-indicator">
                                    {icon.state}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// Mount the app
const root = createRoot(document.getElementById('root')!);
root.render(<App />);
