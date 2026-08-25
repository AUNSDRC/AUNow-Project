export const DUMMY_STORIES = [
  { id: '1', name: 'Your Story', handle: 'me', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d', hasUnseen: false },
  { id: '2', name: 'AUN SGA', handle: 'aun_sga', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', hasUnseen: true },
  { id: '3', name: 'Sarah', handle: 'sarah.j', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d', hasUnseen: true },
  { id: '4', name: 'John Doe', handle: 'john.doe', avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d', hasUnseen: true },
  { id: '5', name: 'IT Dept', handle: 'aun_it', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d', hasUnseen: false },
];

export const DUMMY_POSTS = [
  {
    id: '1',
    type: 'post',
    user: {
      name: 'John Doe',
      handle: 'john.doe',
      avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    },
    timeAgo: '2h',
    content: 'Just had the best class at the library! #AUN #Study',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
    stats: {
      replies: 12,
      reposts: 5,
      likes: 104,
      views: '1.2K',
    }
  },
  {
    id: '2',
    type: 'announcement',
    user: {
      name: 'AUN Administration',
      handle: 'aun_admin',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d',
      isOrg: true,
    },
    timeAgo: '4h',
    subject: 'Midterm Break Schedule Update & Guidelines',
    content: 'Dear Students, please be informed that the midterm break will commence on Friday at 5 PM prompt. All dorms will remain open for international students, but you must register with your Resident Director before Wednesday. The cafeteria will operate on a holiday schedule (10 AM to 6 PM) during this period. The library will also be closed on weekends but open during the week from 9 AM to 4 PM. Please ensure you secure all your valuables before leaving the campus. We wish you a restful break and encourage you to use this time to prepare for your upcoming projects. Enjoy your break!',
    stats: {
      replies: 45,
      reposts: 120,
      likes: 543,
      views: '5.6K',
    }
  },
  {
    id: '3',
    type: 'post',
    user: {
      name: 'Sarah',
      handle: 'sarah.j',
      avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    },
    timeAgo: '6h',
    content: 'Anyone want to play tennis later today? 🎾 The weather is perfect!',
    stats: {
      replies: 8,
      reposts: 1,
      likes: 32,
      views: '400',
    },
    threadReply: {
      id: '3a',
      type: 'post',
      user: {
        name: 'John Doe',
        handle: 'john.doe',
        avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
      },
      timeAgo: '5h',
      isReplyTo: 'sarah.j',
      content: 'I\'m down! Let\'s meet at the courts around 5 PM.',
      stats: {
        replies: 1,
        reposts: 0,
        likes: 5,
        views: '120',
      }
    }
  },
  {
    id: '4',
    type: 'announcement',
    user: {
      name: 'Computer Science Dept',
      handle: 'cs_dept',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026707d',
      isOrg: true,
    },
    timeAgo: '1d',
    subject: 'Annual Hackathon Registration Open!',
    content: 'Registration for the Annual AUN Hackathon is now officially open! This year\'s theme is "AI for Social Good in Africa". Form teams of up to 4 members and sign up via the student portal. We have amazing prizes this year including brand new MacBook Pros for the winning team, cash prizes, and automatic internship interviews with our tech partners. The event will run for 48 straight hours starting next Friday at the e-Library. Don\'t miss out on this opportunity to build something amazing, network with industry professionals, and secure your future in tech! Deadline for registration is Wednesday midnight.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
    stats: {
      replies: 23,
      reposts: 89,
      likes: 210,
      views: '2.1K',
    }
  },
  {
    id: '5',
    type: 'post',
    user: {
      name: 'Campus Life',
      handle: 'aun_campus_life',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026710d',
      isOrg: true,
    },
    timeAgo: '2d',
    content: 'Highlights from the Spring Festival! 🌸 Swipe to see the beautiful decorations and amazing performances by our talented students. Thanks to everyone who came out! #AUNSpringFest #CampusLife',
    images: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
      'https://images.unsplash.com/photo-1470229722913-7c090be5c520?w=800&q=80',
      'https://images.unsplash.com/photo-1540039155733-d7696d4eb559?w=800&q=80'
    ],
    stats: {
      replies: 156,
      reposts: 45,
      likes: 892,
      views: '12K',
    }
  },
  {
    id: '6',
    type: 'post',
    user: {
      name: 'Tameem Muhammed',
      handle: 'tameem.m',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    },
    timeAgo: '3d',
    content: 'Late night coding sessions at the library hits different. ☕️ Building something cool for the hackathon!',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
    stats: {
      replies: 24,
      reposts: 3,
      likes: 112,
      views: '1.5K',
    }
  },
  {
    id: '7',
    type: 'post',
    user: {
      name: 'Sarah',
      handle: 'sarah.j',
      avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    },
    timeAgo: '4d',
    isRepost: true,
    reposterName: 'Tameem Muhammed',
    content: 'Just finished my final year project! Can\'t believe it\'s almost over. 🎉',
    stats: {
      replies: 45,
      reposts: 12,
      likes: 340,
      views: '4.5K',
    }
  },
  {
    id: '8',
    type: 'post',
    user: {
      name: 'John Doe',
      handle: 'john.doe',
      avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
    },
    timeAgo: '5d',
    isReplyTo: 'aun_campus_life',
    content: 'The performances were absolutely incredible! Next year we need a bigger stage for the dance crew. 🔥',
    stats: {
      replies: 2,
      reposts: 0,
      likes: 15,
      views: '200',
    }
  },
  {
    id: '9',
    type: 'post',
    user: {
      name: 'Tameem Muhammed',
      handle: 'tameem.m',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    },
    timeAgo: '1w',
    content: 'This is huge for the tech ecosystem here at AUN! I highly encourage all freshmen to sign up.',
    quotePost: {
      user: {
        name: 'Computer Science Dept',
        handle: 'cs_dept',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026707d',
      },
      timeAgo: '1d',
      content: 'Registration for the Annual AUN Hackathon is now officially open! This year\'s theme is "AI for Social Good in Africa"...',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
    },
    stats: {
      replies: 5,
      reposts: 2,
      likes: 45,
      views: '800',
    }
  }
];
