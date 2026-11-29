export const LETTER_CONTENT = {
  greeting: 'Dearest Etta,',
  paragraphs: [
    {
      text: 'Happy, happy, happy birthday, my sweet husband! ❤️',
      highlight: true,
    },
    "First of all, this isn't meant to be a big letter, molu just wanted to do something a little different for you. Having a website like this wasn't even part of my original plan. I initially thought of creating a little space where I could put together all our pictures and let you revisit our memories whenever you wanted. But as I started working on it and watched everything come together, I felt genuinely so happy.",
    "And you know what? The reason I can even do something like this today is you. You're the one who taught me all these things, encouraged me, and helped me learn. So being able to use what you taught me to create something special for your birthday makes me even happier. It feels like a little piece of you is in this creation too.",
    "Thank you for being there for me, for standing beside me, and for putting up with all my madness. Thank you for understanding me, caring for me, and choosing to stay by my side through everything. I know I'm not always the easiest person to handle, but you still stay, and that means more to me than I can ever explain.",
    "Our love story will always be special to me. Every little moment, every silly conversation, every laugh, every memory, and even the little ups and downs we've been through — they all mean something to me. I know this might be your first time experiencing something like this, and I've tried my best to make it as special as I can. Maybe it's not perfect, but every little part of it is made with so much love.",
    "I don't know what life has planned for us, but one thing I always wish for is to have you beside me through all of it. In our happiest days, in our difficult times, through every up and down — let's keep choosing each other. I'll always be here for you, just as I want you to be there for me.",
    'I want you to be happy, healthy, peaceful, and smiling always. Never forget how important you are to me and how much you mean to my life.',
    "Now, go through our little collection of memories. Rewatch our moments, smile at the silly things we've done, and relive all those beautiful memories we've made together. I hope this little surprise reminds you of how much love is there in every moment we've shared.",
    {
      text: 'I love you so, so much, etta. More than these words could ever express.',
      highlight: true,
    },
    'Happy birthday once again, my favourite person. ❤️',
    {
      text: 'Ummaaaaa! ❤️',
      highlight: true,
    },
  ],
  closing: 'Forever yours,',
  signature: 'Your sweet Luttus',
};

// Actual photo dimensions detected:
// m1: 720x1280 → portrait (tall)
// m2: 960x1280 → portrait
// m3–m7: 960x1280 → portrait
// m8: 959x1280 → portrait
// m9: 960x1280 → portrait
// m10: 720x1280 → tall
// m11: 960x1280 → portrait
// m12: 1174x1280 → near-square
// m13: 1280x1024 → landscape
// m14: 720x1280 → tall
// m15–m17: 960x1280 → portrait
// m18–m21: 960x1280 → portrait
// m22–m24: 960x1280 → portrait
// m25: 959x1280 → portrait
// m26: 960x1280 → portrait

const withBase = (path) => {
  if (/^https?:\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
};

export const GALLERY_PHOTOS = [
  { id: 1,  src: '/photos/m1.jpeg',  alt: 'Memory 1',  title: 'Rainy StyleUnion',         date: 'Memory 01', memory: 'The rainy day we went on a little adventure, escaping into our own cozy world, wrapped in our personal blanket of darkness.', aspect: 'portrait' },
  { id: 2,  src: '/photos/m2.jpeg',  alt: 'Memory 2',  title: 'Black and Black',      date: 'Memory 02', memory: 'Your kisses give me superpowers, especially when you kiss my favourite spot.', aspect: 'portrait' },
  { id: 3,  src: '/photos/m3.jpeg',  alt: 'Memory 3',  title: 'Sweet Fight Cuddles',       date: 'Memory 03', memory: 'Our struggle to take a romantic picture is still a work in progress…!', aspect: 'portrait' },
  { id: 4,  src: '/photos/m4.jpeg',  alt: 'Memory 4',  title: 'Cute Selfies', date: 'Memory 04', memory: 'Even the smallest days turn into treasures whenever I get to spend them with you.', aspect: 'portrait' },
  { id: 5,  src: '/photos/m5.jpeg',  alt: 'Memory 5',  title: 'Mirror Diaries',        date: 'Memory 05', memory: 'Slaying in yellow, with you by my side and your warm hugs holding me close.', aspect: 'portrait' },
  { id: 6,  src: '/photos/m6.jpeg',  alt: 'Memory 6',  title: 'Always Us',           date: 'Memory 06', memory: 'You, my dearest, will always be my favourite teddy.', aspect: 'portrait' },
  { id: 7,  src: '/photos/m7.jpeg',  alt: 'Memory 7',  title: 'The Naughty Hubby',         date: 'Memory 07', memory: 'Cute and childish poses are still my favourite moments with you…!', aspect: 'portrait' },
  { id: 8,  src: '/photos/m8.jpeg',  alt: 'Memory 8',  title: 'All-Time Favourite Pic',       date: 'Memory 08', memory: 'Our favourite songs on repeat with the windows cracked and nowhere we needed to be.', aspect: 'portrait' },
  { id: 9,  src: '/photos/m9.jpeg',  alt: 'Memory 9',  title: 'Secret Smile',        date: 'Memory 09', memory: 'One of the cutest and sweetest pictures we have ever taken.', aspect: 'portrait' },
  { id: 10, src: '/photos/m10.jpeg', alt: 'Memory 10', title: 'Tiny Breaks',      date: 'Memory 10', memory: 'Our little Pookkalam break during first Onam!', aspect: 'portrait' },
  { id: 11, src: '/photos/m11.jpeg', alt: 'Memory 11', title: 'Naughty Luttu',          date: 'Memory 11', memory: 'How do you put up with me and all my craziness, honey?!', aspect: 'portrait' },
  { id: 12, src: '/photos/m12.jpeg', alt: 'Memory 12', title: 'Our Baby Boy',         date: 'Memory 12', memory: 'Haha! Our AI baby boy. Hi, Ache and Amme!', aspect: 'square' },
  { id: 13, src: '/photos/m13.jpeg', alt: 'Memory 13', title: 'Our Baby Girl',          date: 'Memory 13', memory: 'Look at our baby girl, our sweet AI Amaya! Alle, etta?', aspect: 'landscape' },
  { id: 14, src: '/photos/m14.jpeg', alt: 'Memory 14', title: 'Our Wallpaper',         date: 'Memory 14', memory: 'Amidst all the busy days, we took a little time to capture a memorable picture. And here it is!', aspect: 'portrait' },
  { id: 15, src: '/photos/m15.jpeg', alt: 'Memory 15', title: 'For Amma!',     date: 'Memory 15', memory: 'Ettaponn is watching Luttu slaying in her beautiful new dress!', aspect: 'portrait' },
  { id: 16, src: '/photos/m16.jpeg', alt: 'Memory 16', title: 'Our First Onam',   date: 'Memory 16', memory: 'An unposed second caught in time — pure joy, warmth, and you.', aspect: 'portrait' },
  { id: 17, src: '/photos/m17.jpeg', alt: 'Memory 17', title: 'Favourite Snapshot',       date: 'Memory 17', memory: 'A quiet and peaceful moment captured on our first Onam.', aspect: 'portrait' },
  { id: 18, src: '/photos/m18.jpeg', alt: 'Memory 18', title: 'Quiet Comfort',        date: 'Memory 18', memory: 'Even silence with you feels full of warmth and peace.', aspect: 'portrait' },
  { id: 19, src: '/photos/m19.jpeg', alt: 'Memory 19', title: 'Little Surprises',     date: 'Memory 19', memory: 'Thank you for the sweetest surprise, etta! You made my birthday extra special and turned it into an unforgettable, extraordinary day for me. ❤️', aspect: 'portrait' },
  { id: 20, src: '/photos/m20.jpeg', alt: 'Memory 20', title: 'Our Kiddy Face',          date: 'Memory 20', memory: 'Watching you play with me, enjoying your pure joy and these warm little moments.', aspect: 'portrait' },
  { id: 21, src: '/photos/m21.jpeg', alt: 'Memory 21', title: 'Our Amma!',         date: 'Memory 21', memory: 'The day we built our bond stronger than ever.', aspect: 'portrait' },
  { id: 22, src: '/photos/m22.jpeg', alt: 'Memory 22', title: 'Saree & Sweet Melts',       date: 'Memory 22', memory: 'Curvy me in a saree, and you completely melting over me!!', aspect: 'portrait' },
  { id: 23, src: '/photos/m23.jpeg', alt: 'Memory 23', title: 'Soft Evening',         date: 'Memory 23', memory: 'The kind of evening we never want to leave — slow, golden, and all ours.', aspect: 'portrait' },
  { id: 24, src: '/photos/m24.jpeg', alt: 'Memory 24', title: 'Us, Always',           date: 'Memory 24', memory: 'Every photo with you is my favourite photo. Every moment, my favourite memory.', aspect: 'portrait' },
  { id: 25, src: '/photos/m25.jpeg', alt: 'Memory 25', title: 'Ettus 2K Era',       date: 'Memory 25', memory: "Every version of you is my favourite, and your new look is simply awesome!", aspect: 'portrait' },
  { id: 26, src: '/photos/m26.jpeg', alt: 'Memory 26', title: 'Just Like This',            date: 'Memory 26', memory: 'Some moments need no caption — just us, just this, just perfect.', aspect: 'portrait' },
  { id: 27, src: '/photos/m27.jpeg', alt: 'Memory 27', title: 'Our First Couple of Images',    date: 'Memory 27', memory: 'Quiet and tensed road trip together', aspect: 'portrait' },
  { id: 28, src: '/photos/m28.jpeg', alt: 'Memory 28', title: 'KFC Date',           date: 'Memory 28', memory: 'Hunger, love, endless chit-chat and unexpected little moments!', aspect: 'portrait' },
  { id: 29, src: '/photos/m29.jpeg', alt: 'Memory 29', title: 'Cute Road Trip',         date: 'Memory 29', memory: 'My favourite view will always be the world with you standing next to me.', aspect: 'portrait' },
  { id: 30, src: '/photos/m30.jpeg', alt: 'Memory 30', title: 'Forever Favourite',    date: 'Memory 30', memory: 'Thirty memories in, and you are still the best thing that has ever happened to me.', aspect: 'portrait' },
].map((photo) => ({ ...photo, src: withBase(photo.src) }));
