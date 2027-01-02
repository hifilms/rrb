/**
 * Study Audio PWA Configuration
 * ---------------------------------
 * নতুন ক্যাটাগরি যোগ করতে নিচের CATEGORIES অ্যারেতে একটি অবজেক্ট যুক্ত করুন।
 * প্রতিটি ফোল্ডারে MP3 ফাইল রেখে শুধু { file, title } জুড়ে দিলেই হবে।
 */
const APP_CONFIG = {
    lockPin: "123456", // 6-digit PIN (লক না চাইলে "" রাখুন)
  skipSeconds: 10, // -10s / +10s বাটন (চাইলে 15 করতে পারেন)
  speedOptions: [1, 1.25, 1.5, 1.75, 2],
  categories: [/*
    {
      id: "current-affairs",
      label: "Current Affairs",
      folder: "audio/current-affairs",
      tracks: [
        { file: "jan-2026.mp3", title: "January 2026 Highlights" },
        { file: "feb-2026.mp3", title: "February 2026 Highlights" },
        { file: "mar-2026.mp3", title: "March 2026 Highlights" }
      ]
    },*/
    {
      id: "general-science",
      label: "Science",
      folder: "audio/science",
      tracks: [
        { file: "1.m4a", title: "Exploration" },
        { file: "2.m4a", title: "Earth System" }, 
        { file: "3.m4a", title: "Environment" }, 
        { file: "4.m4a", title: "Cell" }, 
        { file: "5.m4a", title: "Tissue" },
        { file: "6.m4a", title: "Reproduction" }, 
        { file: "7.m4a", title: "Diversity" }, 
        { file: "8.m4a", title: "Life Processe" }, 
        { file: "9.m4a", title: "Control & Coordinatio" },
        { file: "10.m4a", title: "Heredity" }, 
        { file: "11.m4a", title: "Motion" }, 
        { file: "12.m4a", title: "Force" }, 
        { file: "13.m4a", title: "Work & Energy" },
        { file: "14.m4a", title: "Sound" },
        { file: "15.m4a", title: "Light" }, 
        { file: "16.m4a", title: "Human Eye" },
        { file: "17.m4a", title: "Electricity" },
        { file: "18.m4a", title: "Magnetism" }
      ]
    }
    /*
    // ভবিষ্যতে নতুন ক্যাটাগরি যোগ করার উদাহরণ:
    ,{
      id: "physics",
      label: "Physics", // না দিলে id থেকে অটো "Physics" হয়ে যাবে
      folder: "audio/physics",
      tracks: [
        { file: "motion.mp3", title: "Motion" },
        { file: "work-energy.mp3", title: "Work & Energy" }
      ]
    }
    */
  ]
};
