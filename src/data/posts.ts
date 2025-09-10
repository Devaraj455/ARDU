import protestBanner from '@/assets/protest-banner.jpg';
import governmentOffice from '@/assets/government-office.jpg';
import decoratedAuto from '@/assets/decorated-auto.jpg';
import crowdBusStop from '@/assets/crowd-bus-stop.jpg';

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userRole: 'admin' | 'member';
  autoNumber?: string;
  caption: string;
  image: string;
  likes: number;
  comments: Comment[];
  createdAt: string;
  isApproved: boolean;
}

export interface Story {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  image: string;
  createdAt: string;
  isApproved: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: string;
}

// Dummy admin posts for Home page
export const adminPosts: Post[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Admin',
    userAvatar: '/placeholder.svg',
    userRole: 'admin',
    caption: "📢 Auto Drivers Strike on Sept 15, 2025 – Join us at Majestic Ground. Together we fight for fair rides and no commission deductions. Unity is our strength! #AutoStrike #FairRides #Unity",
    image: protestBanner,
    likes: 234,
    comments: [
      {
        id: '1',
        userId: '2',
        userName: 'Ramesh Kumar',
        text: 'Count me in! We need to stand together.',
        createdAt: '2024-09-08T10:30:00Z'
      },
      {
        id: '2',
        userId: '3',
        userName: 'Suresh Gowda',
        text: 'Finally someone is taking action. I will be there.',
        createdAt: '2024-09-08T11:15:00Z'
      }
    ],
    createdAt: '2024-09-08T09:00:00Z',
    isApproved: true
  },
  {
    id: '2',
    userId: '1',
    userName: 'Admin',
    userAvatar: '/placeholder.svg',
    userRole: 'admin',
    caption: "🎉 Breaking News: New Government Rule - Zero Commission rides starting next month! This is a huge victory for our community. Your voices have been heard! #Victory #ZeroCommission #Government",
    image: governmentOffice,
    likes: 456,
    comments: [
      {
        id: '3',
        userId: '4',
        userName: 'Lakshmi Devi',
        text: 'This is amazing news! Finally some relief.',
        createdAt: '2024-09-07T15:20:00Z'
      }
    ],
    createdAt: '2024-09-07T14:00:00Z',
    isApproved: true
  }
];

// Dummy member posts for Members page
export const memberPosts: Post[] = [
  {
    id: '3',
    userId: '2',
    userName: 'Ramesh Kumar',
    userAvatar: '/placeholder.svg',
    userRole: 'member',
    autoNumber: 'KA-05-1234',
    caption: "Fight broke out with Rapido bikers at Indiranagar today. These app riders are taking over our spots. Request police to take immediate action and protect our livelihood. #IndirangarIncident #AutoRights",
    image: crowdBusStop,
    likes: 89,
    comments: [
      {
        id: '4',
        userId: '3',
        userName: 'Suresh Gowda',
        text: 'Same issue in Koramangala. We need to unite.',
        createdAt: '2024-09-09T12:30:00Z'
      }
    ],
    createdAt: '2024-09-09T11:45:00Z',
    isApproved: true
  },
  {
    id: '4',
    userId: '4',
    userName: 'Lakshmi Devi',
    userAvatar: '/placeholder.svg',
    userRole: 'member',
    autoNumber: 'KA-01-4455',
    caption: "🇮🇳 Offering free rides for students on Independence Day! Decorated my auto with flags. Small gesture to give back to the community. Proud to serve! #IndependenceDay #FreeRides #ProudDriver",
    image: decoratedAuto,
    likes: 156,
    comments: [
      {
        id: '5',
        userId: '2',
        userName: 'Ramesh Kumar',
        text: 'Great initiative sister! You inspire us all.',
        createdAt: '2024-08-15T10:30:00Z'
      }
    ],
    createdAt: '2024-08-15T08:00:00Z',
    isApproved: true
  }
];

// Dummy stories
export const adminStories: Story[] = [
  {
    id: 's1',
    userId: '1',
    userName: 'Admin',
    userAvatar: '/placeholder.svg',
    image: protestBanner,
    createdAt: '2024-09-10T06:00:00Z',
    isApproved: true
  }
];

export const memberStories: Story[] = [
  {
    id: 's2',
    userId: '2',
    userName: 'Ramesh Kumar',
    userAvatar: '/placeholder.svg',
    image: crowdBusStop,
    createdAt: '2024-09-10T07:00:00Z',
    isApproved: true
  },
  {
    id: 's3',
    userId: '4',
    userName: 'Lakshmi Devi',
    userAvatar: '/placeholder.svg',
    image: decoratedAuto,
    createdAt: '2024-09-10T05:30:00Z',
    isApproved: true
  }
];

// Pending posts (for admin approval)
export const pendingPosts: Post[] = [
  {
    id: '5',
    userId: '3',
    userName: 'Suresh Gowda',
    userAvatar: '/placeholder.svg',
    userRole: 'member',
    autoNumber: 'KA-03-9876',
    caption: "New auto stand opened at Whitefield. Good news for drivers in the area. More organized parking and better passenger pickup points.",
    image: '/placeholder.svg',
    likes: 0,
    comments: [],
    createdAt: '2024-09-10T08:00:00Z',
    isApproved: false
  }
];