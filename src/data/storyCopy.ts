import type { Language } from '../utils/storyState';

export interface WishItem {
  id: number;
  photoIndex: number;
  bn: {
    message: string;
    author: string;
    caption: string;
  };
  en: {
    message: string;
    author: string;
    caption: string;
  };
}

export const STORY_COPY = {
  common: {
    bn: {
      recipientName: 'নুসরাত',
      wellWisherSignature: '— তোমার একজন শুভাকাঙ্ক্ষী',
      sfxMuteLabel: 'সাউন্ড ইফেক্ট বন্ধ করো',
      sfxUnmuteLabel: 'সাউন্ড ইফেক্ট চালু করো',
      musicToggleLabel: 'মিউজিক প্লেয়ার খুলুন',
      musicPlayerTitle: 'আবহ সংগীত',
      ambientTrackName: 'স্নিগ্ধ অ্যাম্বিয়েন্ট পিয়ানো',
      customTrackName: 'কাস্টম জন্মদিনের সুর',
      playMusic: 'চালু করো',
      pauseMusic: 'বিরতি দাও',
      volumeLabel: 'ভলিউম',
      closeLabel: 'বন্ধ করো',
      sceneProgressLabel: 'গল্পের ধাপ',
      goToScenePrefix: 'ধাপে যান',
    },
    en: {
      recipientName: 'Nusrat',
      wellWisherSignature: '— Someone who wishes you well',
      sfxMuteLabel: 'Mute sound effects',
      sfxUnmuteLabel: 'Unmute sound effects',
      musicToggleLabel: 'Open music player',
      musicPlayerTitle: 'Ambient Audio',
      ambientTrackName: 'Soft Ambient Felt Piano',
      customTrackName: 'Custom Birthday Melody',
      playMusic: 'Play',
      pauseMusic: 'Pause',
      volumeLabel: 'Volume',
      closeLabel: 'Close',
      sceneProgressLabel: 'Story progress',
      goToScenePrefix: 'Go to scene',
    },
  },
  scene1: {
    bn: {
      kicker: 'একটি সারপ্রাইজ অপেক্ষা করছে',
      titlePrefix: '',
      titleName: 'নুসরাত',
      titleSuffix: '-এর জন্য',
      hint: 'দরজায় কড়া নাড়ো অথবা কলিং বেল বাজাও',
      doorbellAction: 'কলিং বেল বাজাও',
      knockAction: 'দরজায় কড়া নাড়ো',
      doorbellLabel: 'বেল',
      knockLabel: 'কড়া নাড়ো',
      openingMessage: 'দরজা খুলছে...',
    },
    en: {
      kicker: 'A SURPRISE IS WAITING',
      titlePrefix: 'For ',
      titleName: 'Nusrat',
      titleSuffix: '',
      hint: 'Knock on the door or ring the bell',
      doorbellAction: 'Ring the modern doorbell',
      knockAction: 'Knock on the door',
      doorbellLabel: 'Ring Bell',
      knockLabel: 'Knock',
      openingMessage: 'Opening the door...',
    },
  },
  scene2: {
    bn: {
      prompt: 'এত অন্ধকার কেন? চলো আলো জ্বালিয়ে দিনটা শুরু করি',
      button: 'আলো জ্বালাও',
      switchHint: 'সুইচটি চেপে ঘরের আলো জ্বালাও',
      switchLabel: 'ঘরের লাইট সুইচ চালু করো',
      switchPlateBrand: 'মডুলার সুইচ',
      lightsOnFlash: 'শুভ জন্মদিন, নুসরাত!',
    },
    en: {
      prompt: "Why so dark? Let's turn on the lights to begin",
      button: 'Turn on the light',
      switchHint: 'Tap the wall switch to light up the room',
      switchLabel: 'Turn on the room wall light switch',
      switchPlateBrand: 'Modular Switch',
      lightsOnFlash: 'Happy Birthday, Nusrat!',
    },
  },
  scene3: {
    bn: {
      greeting: 'শুভ জন্মদিন',
      name: 'নুসরাত',
      subtitle: 'আজকের দিনটি শুধু তোমার জন্য',
      gregorianDate: 'বৃহস্পতিবার, ৩ ডিসেম্বর ২০২৬',
      bengaliDate: '১৭ অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ',
      signature: '— তোমার একজন শুভাকাঙ্ক্ষী',
      cta: 'ভেতরে এসো →',
    },
    en: {
      greeting: 'HAPPY BIRTHDAY',
      name: 'Nusrat',
      subtitle: 'Today is all about celebrating you',
      gregorianDate: 'Thursday, December 3, 2026',
      bengaliDate: '17 Agrahayan 1433 Bangabda',
      signature: '— Someone who wishes you well',
      cta: 'Step Inside →',
    },
  },
  scene4: {
    bn: {
      kicker: 'প্রথম চমক',
      title: 'বেলুনগুলো ফাটাও',
      subtitle: 'প্রতিটি বেলুনে লুকানো আছে একটি শুভকামনা',
      balloonButtonPrefix: 'বেলুন',
      balloonPoppedLabel: 'খোলা হয়েছে',
      closeWishBtn: 'দারুণ!',
      completionTitle: 'সব কথা পড়া হয়েছে! এবার কেকের পালা',
      completionCta: 'কেকের কাছে যাও →',
    },
    en: {
      kicker: 'First Surprise',
      title: 'Pop the Balloons',
      subtitle: 'Each balloon holds a warm wish',
      balloonButtonPrefix: 'Pop balloon',
      balloonPoppedLabel: 'Opened',
      closeWishBtn: 'Lovely!',
      completionTitle: 'All wishes read! Time for the cake',
      completionCta: 'Go to the Cake →',
    },
  },
  wishes: [
    {
      id: 1,
      photoIndex: 0,
      bn: {
        message: 'নতুন এই বছরে তোমার প্রতিটি দিন হোক শান্ত, সুন্দর ও সাফল্যে ভরা।',
        author: 'শুভাকাঙ্ক্ষী',
        caption: 'শুভ সকাল ও প্রশান্তির কামনা',
      },
      en: {
        message: 'May every day of this new year bring you peace, joy, and meaningful success.',
        author: 'A Well-Wisher',
        caption: 'Peaceful mornings ahead',
      },
    },
    {
      id: 2,
      photoIndex: 1,
      bn: {
        message: 'তুমি যেমন হাসিখুশি আর ইতিবাচক থাকো, সারাজীবন যেন ঠিক তেমনই থাকো।',
        author: 'শুভাকাঙ্ক্ষী',
        caption: 'অমলিন হাসি ও ইতিবাচকতা',
      },
      en: {
        message:
          'May you always keep that genuine smile and positive energy wherever life takes you.',
        author: 'A Well-Wisher',
        caption: 'Grace and positive warmth',
      },
    },
    {
      id: 3,
      photoIndex: 2,
      bn: {
        message: 'তোমার দেখা প্রতিটি স্বপ্ন আর পরিশ্রম যেন সুন্দরভাবে পূর্ণতা পায়।',
        author: 'শুভাকাঙ্ক্ষী',
        caption: 'স্বপ্ন ও পরিশ্রমের সার্থকতা',
      },
      en: {
        message: 'May all your dreams and hard work turn into wonderful achievements.',
        author: 'A Well-Wisher',
        caption: 'Quiet dedication rewarded',
      },
    },
    {
      id: 4,
      photoIndex: 3,
      bn: {
        message: 'সুস্থতা, মানসিক প্রশান্তি আর ভালো মানুষের সঙ্গ সবসময় তোমার সাথে থাকুক।',
        author: 'শুভাকাঙ্ক্ষী',
        caption: 'সুস্থতা ও সুন্দর মানুষের সান্নিধ্য',
      },
      en: {
        message: 'Wishing you good health, peace of mind, and great company always.',
        author: 'A Well-Wisher',
        caption: 'Well-being and warm company',
      },
    },
    {
      id: 5,
      photoIndex: 4,
      bn: {
        message: 'তোমার জন্মদিনে রইল অনেক অনেক দোয়া ও শুভকামনা। ভালো থেকো সবসময়।',
        author: 'শুভাকাঙ্ক্ষী',
        caption: 'অফুরন্ত দোয়া ও শুভেচ্ছা',
      },
      en: {
        message: 'Sending warmest prayers and best wishes on your birthday. Stay blessed always.',
        author: 'A Well-Wisher',
        caption: 'Warmest prayers always',
      },
    },
  ] satisfies WishItem[],
  scene5: {
    bn: {
      kicker: 'দ্বিতীয় চমক',
      title: 'কেকের মুহূর্ত',
      subtitle: 'মনে মনে সুন্দর একটি ইচ্ছে করো, তারপর ফুঁ দিয়ে মোমবাতিগুলো নিভিয়ে দাও।',
      blowButton: 'ফুঁ দিয়ে মোমবাতি নেভাও',
      blownTitle: 'ইচ্ছে পূর্ণ হোক!',
      blownBody: 'তোমার প্রতিটি সৎ প্রার্থনা আর সুন্দর স্বপ্ন যেন আগামী দিনগুলোতে আলো হয়ে ফিরে আসে।',
      nextCta: 'উপহারটি দেখো →',
    },
    en: {
      kicker: 'Second Surprise',
      title: 'Make a Quiet Wish',
      subtitle: 'Hold a hopeful wish in your heart, then blow out the candles.',
      blowButton: 'Blow Out the Candles',
      blownTitle: 'May Your Wish Come True',
      blownBody: 'May every quiet prayer and hopeful goal unfold gracefully in the year ahead.',
      nextCta: 'Open the Note →',
    },
  },
  scene6: {
    bn: {
      kicker: 'তৃতীয় চমক',
      title: 'একটি ছোট্ট উপহার ও চিঠি',
      closedPrompt: 'খামটি স্পর্শ করে ভেতরের বার্তাটি পড়ো',
      openButton: 'চিঠিটি খোলো',
      salutation: 'প্রিয় নুসরাত,',
      paragraphs: [
        'জন্মদিনের অনেক অনেক শুভেচ্ছা ও আন্তরিক শুভকামনা। মানুষের জীবনে কিছু দিন আসে যখন পেছনের সুন্দর স্মৃতিগুলো কৃতজ্ঞতার সাথে মনে পড়ে, আর সামনের দিনগুলোর জন্য নতুন আশা জাগে—আজ তেমনই একটি দিন।',
        'তুমি সবসময় তোমার নিজস্ব আলোয়, ভদ্রতায় ও সৃজনশীলতায় চারপাশের মানুষকে অনুপ্রাণিত করে যেও। আগামী দিনগুলোতে তোমার সুস্থতা, সম্মান এবং মনের প্রশান্তি অটুট থাকুক—এই দোয়াই রইল।',
      ],
      closing: 'ভালো থেকো, আনন্দে থেকো।',
      signature: '— তোমার একজন শুভাকাঙ্ক্ষী',
      nextCta: 'ছাদের আকাশে যাও →',
    },
    en: {
      kicker: 'Third Surprise',
      title: 'A Small Gift & Note',
      closedPrompt: 'Tap to unseal the envelope and read your birthday note',
      openButton: 'Open the Letter',
      salutation: 'Dear Nusrat,',
      paragraphs: [
        'Wishing you a very happy and peaceful birthday. Some days invite us to pause with gratitude for how far we have come and look ahead with quiet confidence—today is one of those days.',
        'May you continue to inspire those around you with your kindness, poise, and steady spirit. Wishing you lasting health, clarity, and fulfillment in everything you pursue.',
      ],
      closing: 'Stay well and stay blessed.',
      signature: '— Someone who wishes you well',
      nextCta: 'Step Out to the Terrace →',
    },
  },
  scene7: {
    bn: {
      kicker: 'চতুর্থ চমক',
      title: 'আকাশে একটি ফানুস ওড়াও',
      subtitle: 'নতুন বছরের সুন্দর সব শুভকামনা নিয়ে রাতের আকাশে আলো জ্বালাও।',
      releaseButton: 'ফানুসটি ওড়াও',
      releasedTitle: 'আকাশে ভাসছে শুভকামনা',
      releasedSubtitle: 'নতুন পথচলা হোক আলোকিত, শান্ত এবং নিরাপদ।',
      nextCta: 'শেষ স্মারক দেখো →',
    },
    en: {
      kicker: 'Fourth Surprise',
      title: 'Release a Wish Lantern',
      subtitle: 'Send a warm glow of gratitude and hope into the December night sky.',
      releaseButton: 'Light & Release Lantern',
      releasedTitle: 'Floating Into the Night Sky',
      releasedSubtitle: 'May the year ahead be bright, peaceful, and rewarding.',
      nextCta: 'Final Keepsake →',
    },
  },
  scene8: {
    bn: {
      kicker: 'শুভ জন্মদিন স্মারক',
      title: 'ভালো থেকো, নুসরাত',
      dateLine: 'বৃহস্পতিবার, ৩ ডিসেম্বর ২০২৬ · ১৭ অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ',
      closingNote:
        'একজন শুভাকাঙ্ক্ষীর পক্ষ থেকে ছোট্ট এই আয়োজন। তোমার সামনের প্রতিটি অধ্যায় আনন্দ, সুস্থতা ও সাফল্যে ভরে উঠুক।',
      galleryTitle: 'পাঁচটি শুভকামনা',
      replayButton: 'শুরু থেকে আবার দেখো',
      revisitWishesButton: 'বেলুনের শুভেচ্ছাগুলো দেখো',
    },
    en: {
      kicker: 'Birthday Keepsake',
      title: 'Stay Blessed, Nusrat',
      dateLine: 'Thursday, December 3, 2026 · 17 Agrahayan 1433',
      closingNote:
        'A small token of warmth from someone who genuinely wishes you well. May every chapter ahead bring health, serenity, and meaningful milestones.',
      galleryTitle: 'Five Birthday Wishes',
      replayButton: 'Replay From Beginning',
      revisitWishesButton: 'Revisit Balloon Wishes',
    },
  },
} as const;

export function getCopyForLanguage<K extends keyof typeof STORY_COPY>(
  section: K,
  language: Language
): (typeof STORY_COPY)[K] extends { bn: infer B; en: infer E }
  ? Language extends 'bn'
    ? B
    : E
  : never {
  const entry = STORY_COPY[section] as Record<Language, unknown>;
  return entry[language] as never;
}
