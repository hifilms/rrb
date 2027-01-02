const APP_CONFIG = {
  appName: "MCQ Pro",
  lockPin: "151290",
  brandSvg: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
  categories: [
   /* {
      id: "math",
      title: "Math",
      icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
      subcategories: [
        {
          id: "pyq",
          title: "PYQ",
          folder: "math/pyq",
          totalSets: 27
        },
        {
          id: "chapter",
          title: "Typewise",
          folder: "math/chapter",
          totalSets: 4
        }
      ]
    },
    {
      id: "reasoning",
      title: "Reasoning",
      icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2.5-2.5 4.5"/><circle cx="12" cy="17.5" r="0.8" fill="currentColor"/></svg>`,
      subcategories: [
        {
          id: "reasoning_pyq",
          title: "PYQ",
          folder: "reasoning/pyq",
          totalSets: 32
        },
        {
          id: "reasoning_chapter",
          title: "Typewise",
          folder: "reasoning/chapter",
          totalSets: 19
        }
      ]
    },*/
    {
      id: "science",
      title: "Science",
      icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6.5L5.5 18a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 9.5V3"/><path d="M7.5 14h9"/></svg>`,
      subcategories: [
        {
          id: "science_pyq",
          title: "PYQ",
          folder: "science/pyq",
          totalSets: 67
        },
        {
          id: "biology",
          title: "Biology",
          folder: "science/biology",
          totalSets: 24
        },
        {
          id: "physics",
          title: "Physics",
          folder: "science/physics",
          totalSets: 27
        },
        {
          id: "chemistry",
          title: "Chemistry",
          folder: "science/chemistry",
          totalSets: 25
        },
        {
          id: "environment",
          title: "Environment",
          folder: "science/environment",
          totalSets: 9
        }
      ]
    },
    {
      id: "current_affairs",
      title: "Current Affairs",
      icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
      subcategories: [
        {
          id: "ca_pyq",
          title: "PYQ",
          folder: "current_affairs/mix",
          totalSets: 2
        },
        {
          id: "ca_sports",
          title: "Sports",
          folder: "current_affairs/sports",
          totalSets: 2
        },
        {
          id: "ca_awards",
          title: "Awards",
          folder: "current_affairs/awards",
          totalSets: 1
        }
      ]
    },
  ]
};
