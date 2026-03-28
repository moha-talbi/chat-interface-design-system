// Static mock data for UI demonstration

export const currentUser = {
  id: "current-user",
  username: "mohamed",
  email: "mohamed@example.com",
  displayName: "Mohamed",
  avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=mohamed",
  onlineStatus: "online",
  bio: "Software developer from Morocco 🇲🇦",
  location: "Casablanca, Morocco",
  dateOfBirth: "1995-01-01",
  gender: "Male",
  relationshipStatus: "Single"
};

export const users = [
  {
    id: "user-1",
    username: "ahmed",
    email: "ahmed@example.com",
    displayName: "Ahmed",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=ahmed",
    onlineStatus: "online",
    bio: "Love exploring new places and meeting new people! 🌍",
    location: "Rabat, Morocco",
    dateOfBirth: "1995-06-15",
    gender: "Male",
    relationshipStatus: "Single"
  },
  {
    id: "user-2",
    username: "aissam",
    email: "aissam@example.com",
    displayName: "Aissam",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=aissam",
    onlineStatus: "online",
    bio: "Software engineer by day, gamer by night 🎮",
    location: "Marrakech, Morocco",
    dateOfBirth: "1992-03-22",
    gender: "Male",
    relationshipStatus: "In a relationship"
  },
  {
    id: "user-3",
    username: "abdel",
    email: "abdel@example.com",
    displayName: "Abdel",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=abdel",
    onlineStatus: "offline",
    bio: "Artist and designer. Creating beautiful things ✨",
    location: "Fes, Morocco",
    dateOfBirth: "1998-11-08",
    gender: "Male",
    relationshipStatus: "Single"
  },
  {
    id: "user-4",
    username: "marouan",
    email: "marouan@example.com",
    displayName: "Marouan",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=marouan",
    onlineStatus: "online",
    bio: "Full-stack developer | Coffee enthusiast ☕",
    location: "Tangier, Morocco",
    dateOfBirth: "1994-07-30",
    gender: "Male",
    relationshipStatus: "Married"
  },
  {
    id: "user-5",
    username: "issa",
    email: "issa@example.com",
    displayName: "Issa",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=issa",
    onlineStatus: "offline",
    bio: "Traveling the world one country at a time 🌎",
    location: "Agadir, Morocco",
    dateOfBirth: "1990-12-05",
    gender: "Male",
    relationshipStatus: "Single"
  },
  {
    id: "user-6",
    username: "yassine",
    email: "yassine@example.com",
    displayName: "Yassine",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=yassine",
    onlineStatus: "online",
    bio: "Tech enthusiast | Startup founder 🚀",
    location: "Casablanca, Morocco",
    dateOfBirth: "1993-09-12",
    gender: "Male",
    relationshipStatus: "Single"
  },
  {
    id: "user-7",
    username: "hamza",
    email: "hamza@example.com",
    displayName: "Hamza",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=hamza",
    onlineStatus: "online",
    bio: "Data scientist | AI researcher 🤖",
    location: "Rabat, Morocco",
    dateOfBirth: "1996-04-18",
    gender: "Male",
    relationshipStatus: "Single"
  },
  {
    id: "user-8",
    username: "omar",
    email: "omar@example.com",
    displayName: "Omar",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=omar",
    onlineStatus: "offline",
    bio: "Photographer | Visual storyteller 📸",
    location: "Essaouira, Morocco",
    dateOfBirth: "1991-08-25",
    gender: "Male",
    relationshipStatus: "In a relationship"
  }
];

export const messages = [
  {
    id: "msg-1",
    senderId: "user-1",
    receiverId: "current-user",
    content: "Hey! How are you doing?",
    createdAt: "2026-03-26T10:30:00.000Z"
  },
  {
    id: "msg-2",
    senderId: "current-user",
    receiverId: "user-1",
    content: "I'm great! Thanks for asking. How about you?",
    createdAt: "2026-03-26T10:31:00.000Z"
  },
  {
    id: "msg-3",
    senderId: "user-1",
    receiverId: "current-user",
    content: "Doing well! Just working on a new project. Want to grab coffee later?",
    createdAt: "2026-03-26T10:32:00.000Z"
  },
  {
    id: "msg-4",
    senderId: "current-user",
    receiverId: "user-1",
    content: "That sounds great! How about 3pm at the usual spot?",
    createdAt: "2026-03-26T10:33:00.000Z"
  },
  {
    id: "msg-5",
    senderId: "user-2",
    receiverId: "current-user",
    content: "Did you see the latest game release? 🎮",
    createdAt: "2026-03-26T09:15:00.000Z"
  },
  {
    id: "msg-6",
    senderId: "current-user",
    receiverId: "user-2",
    content: "Yes! It looks amazing. Have you tried it yet?",
    createdAt: "2026-03-26T09:20:00.000Z"
  },
  {
    id: "msg-7",
    senderId: "user-2",
    receiverId: "current-user",
    content: "Downloaded it last night. The graphics are insane!",
    createdAt: "2026-03-26T09:22:00.000Z"
  },
  {
    id: "msg-8",
    senderId: "user-4",
    receiverId: "current-user",
    content: "Hey, can you review my code when you get a chance?",
    createdAt: "2026-03-26T08:45:00.000Z"
  },
  {
    id: "msg-9",
    senderId: "current-user",
    receiverId: "user-4",
    content: "Sure! Send me the link.",
    createdAt: "2026-03-26T08:50:00.000Z"
  },
  {
    id: "msg-10",
    senderId: "user-4",
    receiverId: "current-user",
    content: "Thanks! Here it is: github.com/diana-dev/awesome-project",
    createdAt: "2026-03-26T08:52:00.000Z"
  }
];

export const friendships = [
  {
    id: "friendship-1",
    status: "accepted",
    requester: {
      id: "current-user",
      username: "mohamed",
      email: "mohamed@example.com",
      displayName: "Mohamed",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=mohamed",
      onlineStatus: "online"
    },
    addressee: users[0]
  },
  {
    id: "friendship-2",
    status: "accepted",
    requester: users[1],
    addressee: {
      id: "current-user",
      username: "mohamed",
      email: "mohamed@example.com",
      displayName: "Mohamed",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=mohamed",
      onlineStatus: "online"
    }
  },
  {
    id: "friendship-3",
    status: "accepted",
    requester: {
      id: "current-user",
      username: "mohamed",
      email: "mohamed@example.com",
      displayName: "Mohamed",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=mohamed",
      onlineStatus: "online"
    },
    addressee: users[3]
  }
];

export const pendingRequests = [
  {
    id: "request-1",
    status: "pending",
    requester: users[2],
    addressee: {
      id: "current-user",
      username: "mohamed",
      email: "mohamed@example.com",
      displayName: "Mohamed",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=mohamed",
      onlineStatus: "online"
    }
  }
];

export const sentRequests = [
  {
    id: "request-2",
    status: "pending",
    requester: {
      id: "current-user",
      username: "mohamed",
      email: "mohamed@example.com",
      displayName: "Mohamed",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=mohamed",
      onlineStatus: "online"
    },
    addressee: users[4]
  }
];

export const posts = [
  {
    id: "post-1",
    content: "Just finished working on an amazing new feature! Can't wait to share it with everyone. 🚀",
    authorId: "user-1",
    author: {
      id: "user-1",
      username: "ahmed",
      displayName: "Ahmed",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=ahmed"
    },
    likesCount: 12,
    isLikedByMe: false,
    commentsCount: 3,
    createdAt: "2026-03-26T09:00:00.000Z"
  },
  {
    id: "post-2",
    content: "Beautiful sunset today! Nature is amazing 🌅",
    authorId: "user-2",
    author: {
      id: "user-2",
      username: "aissam",
      displayName: "Aissam",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=aissam"
    },
    likesCount: 24,
    isLikedByMe: true,
    commentsCount: 5,
    createdAt: "2026-03-26T07:30:00.000Z"
  },
  {
    id: "post-3",
    content: "New design project in the works! Stay tuned for updates ✨",
    authorId: "user-3",
    author: {
      id: "user-3",
      username: "abdel",
      displayName: "Abdel",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=abdel"
    },
    likesCount: 8,
    isLikedByMe: false,
    commentsCount: 2,
    createdAt: "2026-03-25T18:00:00.000Z"
  },
  {
    id: "post-4",
    content: "Coffee and code - the perfect combination ☕💻",
    authorId: "user-4",
    author: {
      id: "user-4",
      username: "marouan",
      displayName: "Marouan",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=marouan"
    },
    likesCount: 15,
    isLikedByMe: true,
    commentsCount: 4,
    createdAt: "2026-03-25T14:20:00.000Z"
  }
];

export const conversations = [
  {
    partner: users[0],
    lastMessage: {
      content: "That sounds great! How about 3pm at the usual spot?",
      createdAt: "2026-03-26T10:33:00.000Z"
    }
  },
  {
    partner: users[1],
    lastMessage: {
      content: "Downloaded it last night. The graphics are insane!",
      createdAt: "2026-03-26T09:22:00.000Z"
    }
  },
  {
    partner: users[3],
    lastMessage: {
      content: "Thanks! Here it is: github.com/diana-dev/awesome-project",
      createdAt: "2026-03-26T08:52:00.000Z"
    }
  }
];
