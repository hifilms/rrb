window.MCQ_SET_TITLE = "Type 2 (Direction and Distance)";

window.MCQ_DATA = [
 {
    question: "বিন্দু $B$ থেকে শুরু করে, একজন ব্যক্তি পশ্চিম দিকে $46\\text{ km}$ যায়। তারপর সে বামে ঘুরে $25\\text{ km}$ যায়, এরপর আবার বামে ঘুরে $35\\text{ km}$ দূরত্ব অতিক্রম করে। এরপর সে আবার বামে ঘুরে $67\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $11\\text{ km}$ গিয়ে বিন্দু $Q$-এ থামে। শুরুর বিন্দু $B$ থেকে শেষ বিন্দু $Q$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (অন্যভাবে উল্লেখ না থাকলে, সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "উত্তর দিকে $42\\text{ km}$",
      "দক্ষিণ দিকে $42\\text{ km}$",
      "উত্তর দিকে $40\\text{ km}$",
      "দক্ষিণ দিকে $40\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি বিন্দু $B$ মূলবিন্দু $(0, 0)$।<br>১. পশ্চিম দিকে $46\\text{ km}$ $\\rightarrow$ অবস্থান $(-46, 0)$।<br>২. বামে (দক্ষিণে) ঘুরে $25\\text{ km}$ $\\rightarrow$ অবস্থান $(-46, -25)$।<br>৩. বামে (পূর্বে) ঘুরে $35\\text{ km}$ $\\rightarrow$ অবস্থান $(-11, -25)$।<br>৪. বামে (উত্তরে) ঘুরে $67\\text{ km}$ $\\rightarrow$ অবস্থান $(-11, -25 + 67) = (-11, 42)$।<br>৫. ডানে (পূর্বে) ঘুরে $11\\text{ km}$ $\\rightarrow$ বিন্দু $Q(-11 + 11, 42) = (0, 42)$।<br>অতএব, শুরুর বিন্দু $B(0, 0)$ থেকে শেষ বিন্দু $Q(0, 42)$ **উত্তর দিকে $42\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 150\" width=\"260\" height=\"150\"><line x1=\"130\" y1=\"10\" x2=\"130\" y2=\"140\" stroke=\"#888\" stroke-dasharray=\"3,3\"/><line x1=\"10\" y1=\"110\" x2=\"250\" y2=\"110\" stroke=\"#888\" stroke-dasharray=\"3,3\"/><polyline points=\"130,110 50,110 50,130 90,130 90,35 130,35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"130\" y1=\"110\" x2=\"130\" y2=\"35\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"130\" cy=\"110\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"130\" cy=\"35\" r=\"3\" fill=\"#dc2626\"/><text x=\"135\" y=\"122\" font-size=\"11\" fill=\"#2563eb\">B (শুরু)</text><text x=\"135\" y=\"32\" font-size=\"11\" fill=\"#dc2626\">Q (শেষ)</text><text x=\"135\" y=\"75\" font-size=\"10\" fill=\"#16a34a\">42 km (উত্তর)</text></svg>",
    trick: "• পশ্চিম: $46$, পূর্ব: $35 + 11 = 46$ $\\rightarrow$ নিট পূর্ব-পশ্চিম $= 0$।<br>• দক্ষিণ: $25$, উত্তর: $67$ $\\rightarrow$ নিট উত্তর $= 67 - 25 = 42\\text{ km}$।<br>সরাসরি নিট অবস্থানই উত্তর, অর্থাৎ $B$ থেকে $Q$ **উত্তর দিকে $42\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">উত্তর ৬৭ - দক্ষিণ ২৫ = উত্তর ৪২</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">B থেকে Q = উত্তর দিকে ৪২ km</text></svg>"
  },
  {
    question: "বিন্দু $C$ থেকে শুরু করে, একজন ব্যক্তি উত্তর দিকে $34\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $22\\text{ km}$ যায়, এরপর আবার ডানে ঘুরে $52\\text{ km}$ যায়। এরপর সে বামে ঘুরে $18\\text{ km}$ যায় এবং সবশেষে বামে ঘুরে $18\\text{ km}$ গিয়ে বিন্দু $R$-এ থামে। শুরুর বিন্দু $C$ থেকে শেষ বিন্দু $R$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পূর্ব দিকে $40\\text{ km}$",
      "পশ্চিম দিকে $40\\text{ km}$",
      "পূর্ব দিকে $36\\text{ km}$",
      "দক্ষিণ দিকে $40\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $C(0, 0)$।<br>১. উত্তর $34\\text{ km}$ $\\rightarrow$ $(0, 34)$।<br>২. ডানে (পূর্ব) $22\\text{ km}$ $\\rightarrow$ $(22, 34)$।<br>৩. ডানে (দক্ষিণ) $52\\text{ km}$ $\\rightarrow$ $(22, -18)$।<br>৪. বামে (পূর্ব) $18\\text{ km}$ $\\rightarrow$ $(40, -18)$।<br>৫. বামে (উত্তর) $18\\text{ km}$ $\\rightarrow$ বিন্দু $R(40, 0)$।<br>শুরুর বিন্দু $C(0, 0)$ থেকে শেষ বিন্দু $R(40, 0)$ **পূর্ব দিকে $40\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 140\" width=\"260\" height=\"140\"><polyline points=\"40,80 40,35 72,35 72,102 98,102 98,80\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"40\" y1=\"80\" x2=\"98\" y2=\"80\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"40\" cy=\"80\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"98\" cy=\"80\" r=\"3\" fill=\"#dc2626\"/><text x=\"28\" y=\"84\" font-size=\"11\" fill=\"#2563eb\">C</text><text x=\"103\" y=\"84\" font-size=\"11\" fill=\"#dc2626\">R</text><text x=\"50\" y=\"74\" font-size=\"10\" fill=\"#16a34a\">40 km (পূর্ব)</text></svg>",
    trick: "• উত্তর: $34 + 18 = 52$, দক্ষিণ: $52$ $\\rightarrow$ নিট উল্লম্ব $= 0$।<br>• পূর্ব: $22 + 18 = 40\\text{ km}$।<br>তাই $C$ থেকে $R$ **পূর্ব দিকে $40\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট পূর্ব = ২২ + ১৮ = ৪০ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">C থেকে R = পূর্ব দিকে ৪০ km</text></svg>"
  },
  {
    question: "বিন্দু $D$ থেকে শুরু করে, একজন ব্যক্তি পূর্ব দিকে $29\\text{ km}$ যায়। তারপর সে বামে ঘুরে $38\\text{ km}$ যায়, এরপর ডানে ঘুরে $21\\text{ km}$ যায়। এরপর সে ডানে ঘুরে $63\\text{ km}$ যায় এবং সবশেষে ডানে ঘুরে $50\\text{ km}$ গিয়ে বিন্দু $S$-এ থামে। শুরুর বিন্দু $D$ থেকে শেষ বিন্দু $S$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "দক্ষিণ দিকে $25\\text{ km}$",
      "উত্তর দিকে $25\\text{ km}$",
      "পূর্ব দিকে $25\\text{ km}$",
      "পশ্চিম দিকে $25\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $D(0, 0)$।<br>১. পূর্ব $29\\text{ km}$ $\\rightarrow$ $(29, 0)$।<br>২. বামে (উত্তর) $38\\text{ km}$ $\\rightarrow$ $(29, 38)$।<br>৩. ডানে (পূর্ব) $21\\text{ km}$ $\\rightarrow$ $(50, 38)$।<br>৪. ডানে (দক্ষিণ) $63\\text{ km}$ $\\rightarrow$ $(50, -25)$।<br>৫. ডানে (পশ্চিম) $50\\text{ km}$ $\\rightarrow$ বিন্দু $S(0, -25)$।<br>শুরুর বিন্দু $D(0, 0)$ থেকে শেষ বিন্দু $S(0, -25)$ **দক্ষিণ দিকে $25\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 140\" width=\"260\" height=\"140\"><polyline points=\"70,65 110,65 110,22 145,22 145,105 70,105\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"70\" y1=\"65\" x2=\"70\" y2=\"105\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"70\" cy=\"65\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"70\" cy=\"105\" r=\"3\" fill=\"#dc2626\"/><text x=\"55\" y=\"68\" font-size=\"11\" fill=\"#2563eb\">D</text><text x=\"55\" y=\"108\" font-size=\"11\" fill=\"#dc2626\">S</text><text x=\"75\" y=\"88\" font-size=\"10\" fill=\"#16a34a\">25 km (দক্ষিণ)</text></svg>",
    trick: "• পূর্ব: $29 + 21 = 50$, পশ্চিম: $50$ $\\rightarrow$ অনুভূমিক $= 0$।<br>• দক্ষিণ: $63$, উত্তর: $38$ $\\rightarrow$ নিট দক্ষিণ $= 63 - 38 = 25\\text{ km}$।<br>তাই $D$ থেকে $S$ **দক্ষিণ দিকে $25\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">দক্ষিণ ৬৩ - উত্তর ৩৮ = দক্ষিণ ২৫</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">D থেকে S = দক্ষিণ দিকে ২৫ km</text></svg>"
  },
  {
    question: "বিন্দু $E$ থেকে শুরু করে, একজন ব্যক্তি দক্ষিণ দিকে $48\\text{ km}$ যায়। তারপর সে বামে ঘুরে $32\\text{ km}$ যায়, এরপর বামে ঘুরে $48\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $18\\text{ km}$ গিয়ে বিন্দু $T$-এ থামে। শুরুর বিন্দু $E$ থেকে শেষ বিন্দু $T$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পূর্ব দিকে $50\\text{ km}$",
      "পশ্চিম দিকে $50\\text{ km}$",
      "উত্তর দিকে $50\\text{ km}$",
      "দক্ষিণ দিকে $50\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $E(0, 0)$।<br>১. দক্ষিণ $48\\text{ km}$ $\\rightarrow$ $(0, -48)$।<br>২. বামে (পূর্ব) $32\\text{ km}$ $\\rightarrow$ $(32, -48)$।<br>৩. বামে (উত্তর) $48\\text{ km}$ $\\rightarrow$ $(32, 0)$।<br>৪. ডানে (পূর্ব) $18\\text{ km}$ $\\rightarrow$ বিন্দু $T(50, 0)$।<br>শুরুর বিন্দু $E(0, 0)$ থেকে শেষ বিন্দু $T(50, 0)$ **পূর্ব দিকে $50\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"45,35 45,95 95,95 95,35 130,35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"45\" y1=\"35\" x2=\"130\" y2=\"35\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"45\" cy=\"35\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"130\" cy=\"35\" r=\"3\" fill=\"#dc2626\"/><text x=\"35\" y=\"30\" font-size=\"10\" fill=\"#2563eb\">E</text><text x=\"128\" y=\"30\" font-size=\"10\" fill=\"#dc2626\">T</text><text x=\"65\" y=\"50\" font-size=\"10\" fill=\"#16a34a\">50 km (পূর্ব)</text></svg>",
    trick: "• দক্ষিণ $48$ ও উত্তর $48$ বাতিল।<br>• পূর্ব: $32 + 18 = 50\\text{ km}$।<br>তাই $E$ থেকে $T$ **পূর্ব দিকে $50\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট পূর্ব = ৩২ + ১৮ = ৫০ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">E থেকে T = পূর্ব দিকে ৫০ km</text></svg>"
  },
  {
    question: "বিন্দু $F$ থেকে শুরু করে, একজন ব্যক্তি পশ্চিম দিকে $27\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $44\\text{ km}$ যায়, এরপর ডানে ঘুরে $27\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $16\\text{ km}$ গিয়ে বিন্দু $U$-এ থামে। শুরুর বিন্দু $F$ থেকে শেষ বিন্দু $U$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "উত্তর দিকে $60\\text{ km}$",
      "দক্ষিণ দিকে $60\\text{ km}$",
      "পূর্ব দিকে $60\\text{ km}$",
      "পশ্চিম দিকে $60\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $F(0, 0)$।<br>১. পশ্চিম $27\\text{ km}$ $\\rightarrow$ $(-27, 0)$।<br>২. ডানে (উত্তর) $44\\text{ km}$ $\\rightarrow$ $(-27, 44)$।<br>৩. ডানে (পূর্ব) $27\\text{ km}$ $\\rightarrow$ $(0, 44)$।<br>৪. বামে (উত্তর) $16\\text{ km}$ $\\rightarrow$ বিন্দু $U(0, 60)$।<br>শুরুর বিন্দু $F(0, 0)$ থেকে শেষ বিন্দু $U(0, 60)$ **উত্তর দিকে $60\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"145,105 90,105 90,50 145,50 145,25\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"145\" y1=\"105\" x2=\"145\" y2=\"25\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"145\" cy=\"105\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"145\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/><text x=\"150\" y=\"108\" font-size=\"10\" fill=\"#2563eb\">F</text><text x=\"150\" y=\"28\" font-size=\"10\" fill=\"#dc2626\">U</text><text x=\"150\" y=\"72\" font-size=\"10\" fill=\"#16a34a\">60 km (উত্তর)</text></svg>",
    trick: "• পশ্চিম $27$ ও পূর্ব $27$ বাতিল।<br>• উত্তর: $44 + 16 = 60\\text{ km}$।<br>তাই $F$ থেকে $U$ **উত্তর দিকে $60\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট উত্তর = ৪৪ + ১৬ = ৬০ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">F থেকে U = উত্তর দিকে ৬০ km</text></svg>"
  },
  {
    question: "বিন্দু $G$ থেকে শুরু করে, একজন ব্যক্তি উত্তর দিকে $56\\text{ km}$ যায়। তারপর সে বামে ঘুরে $33\\text{ km}$ যায়, এরপর বামে ঘুরে $56\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $13\\text{ km}$ গিয়ে বিন্দু $V$-এ থামে। শুরুর বিন্দু $G$ থেকে শেষ বিন্দু $V$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পশ্চিম দিকে $20\\text{ km}$",
      "পূর্ব দিকে $20\\text{ km}$",
      "উত্তর দিকে $20\\text{ km}$",
      "দক্ষিণ দিকে $20\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $G(0, 0)$।<br>১. উত্তর $56\\text{ km}$ $\\rightarrow$ $(0, 56)$।<br>২. বামে (পশ্চিম) $33\\text{ km}$ $\\rightarrow$ $(-33, 56)$।<br>৩. বামে (দক্ষিণ) $56\\text{ km}$ $\\rightarrow$ $(-33, 0)$।<br>৪. বামে (পূর্ব) $13\\text{ km}$ $\\rightarrow$ বিন্দু $V(-20, 0)$।<br>শুরুর বিন্দু $G(0, 0)$ থেকে শেষ বিন্দু $V(-20, 0)$ **পশ্চিম দিকে $20\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"165,90 165,30 95,30 95,90 125,90\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"165\" y1=\"90\" x2=\"125\" y2=\"90\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"165\" cy=\"90\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"125\" cy=\"90\" r=\"3\" fill=\"#dc2626\"/><text x=\"170\" y=\"94\" font-size=\"10\" fill=\"#2563eb\">G</text><text x=\"118\" y=\"105\" font-size=\"10\" fill=\"#dc2626\">V</text><text x=\"125\" y=\"83\" font-size=\"10\" fill=\"#16a34a\">20 km (পশ্চিম)</text></svg>",
    trick: "• উত্তর $56$ ও দক্ষিণ $56$ বাতিল।<br>• পশ্চিম $33$, পূর্ব $13$ $\\rightarrow$ নিট পশ্চিম $= 33 - 13 = 20\\text{ km}$।<br>তাই $G$ থেকে $V$ **পশ্চিম দিকে $20\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">পশ্চিম ৩৩ - পূর্ব ১৩ = পশ্চিম ২০</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">G থেকে V = পশ্চিম দিকে ২০ km</text></svg>"
  },
  {
    question: "বিন্দু $H$ থেকে শুরু করে, একজন ব্যক্তি পূর্ব দিকে $41\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $37\\text{ km}$ যায়, এরপর ডানে ঘুরে $41\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $12\\text{ km}$ গিয়ে বিন্দু $W$-এ থামে। শুরুর বিন্দু $H$ থেকে শেষ বিন্দু $W$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "দক্ষিণ দিকে $25\\text{ km}$",
      "উত্তর দিকে $25\\text{ km}$",
      "পূর্ব দিকে $25\\text{ km}$",
      "পশ্চিম দিকে $25\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $H(0, 0)$।<br>১. পূর্ব $41\\text{ km}$ $\\rightarrow$ $(41, 0)$।<br>২. ডানে (দক্ষিণ) $37\\text{ km}$ $\\rightarrow$ $(41, -37)$।<br>৩. ডানে (পশ্চিম) $41\\text{ km}$ $\\rightarrow$ $(0, -37)$।<br>৪. ডানে (উত্তর) $12\\text{ km}$ $\\rightarrow$ বিন্দু $W(0, -25)$।<br>শুরুর বিন্দু $H(0, 0)$ থেকে শেষ বিন্দু $W(0, -25)$ **দক্ষিণ দিকে $25\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"75,30 145,30 145,100 75,100 75,70\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"75\" y1=\"30\" x2=\"75\" y2=\"70\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"75\" cy=\"30\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"75\" cy=\"70\" r=\"3\" fill=\"#dc2626\"/><text x=\"60\" y=\"33\" font-size=\"10\" fill=\"#2563eb\">H</text><text x=\"60\" y=\"73\" font-size=\"10\" fill=\"#dc2626\">W</text><text x=\"80\" y=\"54\" font-size=\"10\" fill=\"#16a34a\">25 km (দক্ষিণ)</text></svg>",
    trick: "• পূর্ব $41$ ও পশ্চিম $41$ বাতিল।<br>• দক্ষিণ $37$, উত্তর $12$ $\\rightarrow$ নিট দক্ষিণ $= 37 - 12 = 25\\text{ km}$।<br>তাই $H$ থেকে $W$ **দক্ষিণ দিকে $25\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">দক্ষিণ ৩৭ - উত্তর ১২ = দক্ষিণ ২৫</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">H থেকে W = দক্ষিণ দিকে ২৫ km</text></svg>"
  },
  {
    question: "বিন্দু $J$ থেকে শুরু করে, একজন ব্যক্তি পশ্চিম দিকে $62\\text{ km}$ যায়। তারপর সে বামে ঘুরে $24\\text{ km}$ যায়, এরপর বামে ঘুরে $28\\text{ km}$ যায়। এরপর সে বামে ঘুরে $24\\text{ km}$ যায় এবং সবশেষে বামে ঘুরে $14\\text{ km}$ গিয়ে বিন্দু $X$-এ থামে। শুরুর বিন্দু $J$ থেকে শেষ বিন্দু $X$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পশ্চিম দিকে $48\\text{ km}$",
      "পূর্ব দিকে $48\\text{ km}$",
      "উত্তর দিকে $48\\text{ km}$",
      "দক্ষিণ দিকে $48\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $J(0, 0)$।<br>১. পশ্চিম $62\\text{ km}$ $\\rightarrow$ $(-62, 0)$।<br>২. বামে (দক্ষিণ) $24\\text{ km}$ $\\rightarrow$ $(-62, -24)$।<br>৩. বামে (পূর্ব) $28\\text{ km}$ $\\rightarrow$ $(-34, -24)$।<br>৪. বামে (উত্তর) $24\\text{ km}$ $\\rightarrow$ $(-34, 0)$।<br>৫. বামে (পশ্চিম) $14\\text{ km}$ $\\rightarrow$ বিন্দু $X(-48, 0)$।<br>শুরুর বিন্দু $J(0, 0)$ থেকে শেষ বিন্দু $X(-48, 0)$ **পশ্চিম দিকে $48\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"180,45 55,45 55,95 110,95 110,45 85,45\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"180\" y1=\"45\" x2=\"85\" y2=\"45\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"180\" cy=\"45\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"85\" cy=\"45\" r=\"3\" fill=\"#dc2626\"/><text x=\"184\" y=\"49\" font-size=\"10\" fill=\"#2563eb\">J</text><text x=\"80\" y=\"38\" font-size=\"10\" fill=\"#dc2626\">X</text><text x=\"115\" y=\"60\" font-size=\"10\" fill=\"#16a34a\">48 km (পশ্চিম)</text></svg>",
    trick: "• দক্ষিণ $24$ ও উত্তর $24$ বাতিল।<br>• পশ্চিম: $62 + 14 = 76$, পূর্ব: $28$ $\\rightarrow$ নিট পশ্চিম $= 76 - 28 = 48\\text{ km}$।<br>তাই $J$ থেকে $X$ **পশ্চিম দিকে $48\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">পশ্চিম ৭৬ - পূর্ব ২৮ = পশ্চিম ৪৮</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">J থেকে X = পশ্চিম দিকে ৪৮ km</text></svg>"
  },
  {
    question: "বিন্দু $K$ থেকে শুরু করে, একজন ব্যক্তি দক্ষিণ দিকে $31\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $45\\text{ km}$ যায়, এরপর ডানে ঘুরে $31\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $15\\text{ km}$ গিয়ে বিন্দু $Y$-এ থামে। শুরুর বিন্দু $K$ থেকে শেষ বিন্দু $Y$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পশ্চিম দিকে $60\\text{ km}$",
      "পূর্ব দিকে $60\\text{ km}$",
      "উত্তর দিকে $60\\text{ km}$",
      "দক্ষিণ দিকে $60\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $K(0, 0)$।<br>১. দক্ষিণ $31\\text{ km}$ $\\rightarrow$ $(0, -31)$।<br>২. ডানে (পশ্চিম) $45\\text{ km}$ $\\rightarrow$ $(-45, -31)$।<br>৩. ডানে (উত্তর) $31\\text{ km}$ $\\rightarrow$ $(-45, 0)$।<br>৪. বামে (পশ্চিম) $15\\text{ km}$ $\\rightarrow$ বিন্দু $Y(-60, 0)$।<br>শুরুর বিন্দু $K(0, 0)$ থেকে শেষ বিন্দু $Y(-60, 0)$ **পশ্চিম দিকে $60\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"185,45 185,95 100,95 100,45 70,45\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"185\" y1=\"45\" x2=\"70\" y2=\"45\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"185\" cy=\"45\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"70\" cy=\"45\" r=\"3\" fill=\"#dc2626\"/><text x=\"189\" y=\"49\" font-size=\"10\" fill=\"#2563eb\">K</text><text x=\"64\" y=\"38\" font-size=\"10\" fill=\"#dc2626\">Y</text><text x=\"110\" y=\"60\" font-size=\"10\" fill=\"#16a34a\">60 km (পশ্চিম)</text></svg>",
    trick: "• দক্ষিণ $31$ ও উত্তর $31$ বাতিল।<br>• পশ্চিম: $45 + 15 = 60\\text{ km}$।<br>তাই $K$ থেকে $Y$ **পশ্চিম দিকে $60\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট পশ্চিম = ৪৫ + ১৫ = ৬০ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">K থেকে Y = পশ্চিম দিকে ৬০ km</text></svg>"
  },
  {
    question: "বিন্দু $L$ থেকে শুরু করে, একজন ব্যক্তি উত্তর দিকে $72\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $19\\text{ km}$ যায়, এরপর ডানে ঘুরে $34\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $19\\text{ km}$ গিয়ে বিন্দু $Z$-এ থামে। শুরুর বিন্দু $L$ থেকে শেষ বিন্দু $Z$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "উত্তর দিকে $38\\text{ km}$",
      "দক্ষিণ দিকে $38\\text{ km}$",
      "পূর্ব দিকে $38\\text{ km}$",
      "পশ্চিম দিকে $38\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $L(0, 0)$।<br>১. উত্তর $72\\text{ km}$ $\\rightarrow$ $(0, 72)$।<br>২. ডানে (পূর্ব) $19\\text{ km}$ $\\rightarrow$ $(19, 72)$।<br>৩. ডানে (দক্ষিণ) $34\\text{ km}$ $\\rightarrow$ $(19, 38)$।<br>৪. ডানে (পশ্চিম) $19\\text{ km}$ $\\rightarrow$ বিন্দু $Z(0, 38)$।<br>শুরুর বিন্দু $L(0, 0)$ থেকে শেষ বিন্দু $Z(0, 38)$ **উত্তর দিকে $38\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"110,105 110,25 145,25 145,62 110,62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"110\" y1=\"105\" x2=\"110\" y2=\"62\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"110\" cy=\"105\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"110\" cy=\"62\" r=\"3\" fill=\"#dc2626\"/><text x=\"96\" y=\"108\" font-size=\"10\" fill=\"#2563eb\">L</text><text x=\"96\" y=\"65\" font-size=\"10\" fill=\"#dc2626\">Z</text><text x=\"115\" y=\"88\" font-size=\"10\" fill=\"#16a34a\">38 km (উত্তর)</text></svg>",
    trick: "• পূর্ব $19$ ও পশ্চিম $19$ বাতিল।<br>• উত্তর $72$, দক্ষিণ $34$ $\\rightarrow$ নিট উত্তর $= 72 - 34 = 38\\text{ km}$।<br>তাই $L$ থেকে $Z$ **উত্তর দিকে $38\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">উত্তর ৭২ - দক্ষিণ ৩৪ = উত্তর ৩৮</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">L থেকে Z = উত্তর দিকে ৩৮ km</text></svg>"
  },
  {
    question: "বিন্দু $M$ থেকে শুরু করে, একজন ব্যক্তি পূর্ব দিকে $49\\text{ km}$ যায়। তারপর সে বামে ঘুরে $33\\text{ km}$ যায়, এরপর বামে ঘুরে $21\\text{ km}$ যায়। এরপর সে বামে ঘুরে $33\\text{ km}$ যায় এবং সবশেষে বামে ঘুরে $17\\text{ km}$ গিয়ে বিন্দু $N$-এ থামে। শুরুর বিন্দু $M$ থেকে শেষ বিন্দু $N$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পূর্ব দিকে $45\\text{ km}$",
      "পশ্চিম দিকে $45\\text{ km}$",
      "উত্তর দিকে $45\\text{ km}$",
      "দক্ষিণ দিকে $45\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $M(0, 0)$।<br>১. পূর্ব $49\\text{ km}$ $\\rightarrow$ $(49, 0)$।<br>২. বামে (উত্তর) $33\\text{ km}$ $\\rightarrow$ $(49, 33)$।<br>৩. বামে (পশ্চিম) $21\\text{ km}$ $\\rightarrow$ $(28, 33)$।<br>৪. বামে (দক্ষিণ) $33\\text{ km}$ $\\rightarrow$ $(28, 0)$।<br>৫. বামে (পূর্ব) $17\\text{ km}$ $\\rightarrow$ বিন্দু $N(45, 0)$।<br>শুরুর বিন্দু $M(0, 0)$ থেকে শেষ বিন্দু $N(45, 0)$ **পূর্ব দিকে $45\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"40,85 140,85 140,35 95,35 95,85 130,85\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"40\" y1=\"85\" x2=\"130\" y2=\"85\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"40\" cy=\"85\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"130\" cy=\"85\" r=\"3\" fill=\"#dc2626\"/><text x=\"30\" y=\"100\" font-size=\"10\" fill=\"#2563eb\">M</text><text x=\"128\" y=\"100\" font-size=\"10\" fill=\"#dc2626\">N</text><text x=\"65\" y=\"102\" font-size=\"10\" fill=\"#16a34a\">45 km (পূর্ব)</text></svg>",
    trick: "• উত্তর $33$ ও দক্ষিণ $33$ বাতিল।<br>• পূর্ব: $49 + 17 = 66$, পশ্চিম: $21$ $\\rightarrow$ নিট পূর্ব $= 66 - 21 = 45\\text{ km}$।<br>তাই $M$ থেকে $N$ **পূর্ব দিকে $45\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">পূর্ব ৬৬ - পশ্চিম ২১ = পূর্ব ৪৫</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">M থেকে N = পূর্ব দিকে ৪৫ km</text></svg>"
  },
  {
    question: "বিন্দু $O$ থেকে শুরু করে, একজন ব্যক্তি পশ্চিম দিকে $37\\text{ km}$ যায়। তারপর সে বামে ঘুরে $26\\text{ km}$ যায়, এরপর বামে ঘুরে $37\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $15\\text{ km}$ গিয়ে বিন্দু $A$-এ থামে। শুরুর বিন্দু $O$ থেকে শেষ বিন্দু $A$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "দক্ষিণ দিকে $11\\text{ km}$",
      "উত্তর দিকে $11\\text{ km}$",
      "পূর্ব দিকে $11\\text{ km}$",
      "পশ্চিম দিকে $11\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $O(0, 0)$।<br>১. পশ্চিম $37\\text{ km}$ $\\rightarrow$ $(-37, 0)$।<br>২. বামে (দক্ষিণ) $26\\text{ km}$ $\\rightarrow$ $(-37, -26)$।<br>৩. বামে (পূর্ব) $37\\text{ km}$ $\\rightarrow$ $(0, -26)$।<br>৪. বামে (উত্তর) $15\\text{ km}$ $\\rightarrow$ বিন্দু $A(0, -11)$।<br>শুরুর বিন্দু $O(0, 0)$ থেকে শেষ বিন্দু $A(0, -11)$ **দক্ষিণ দিকে $11\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"150,35 85,35 85,95 150,95 150,62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"150\" y1=\"35\" x2=\"150\" y2=\"62\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"150\" cy=\"35\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"150\" cy=\"62\" r=\"3\" fill=\"#dc2626\"/><text x=\"155\" y=\"38\" font-size=\"10\" fill=\"#2563eb\">O</text><text x=\"155\" y=\"65\" font-size=\"10\" fill=\"#dc2626\">A</text><text x=\"155\" y=\"52\" font-size=\"10\" fill=\"#16a34a\">11 km (দক্ষিণ)</text></svg>",
    trick: "• পশ্চিম $37$ ও পূর্ব $37$ বাতিল।<br>• দক্ষিণ $26$, উত্তর $15$ $\\rightarrow$ নিট দক্ষিণ $= 26 - 15 = 11\\text{ km}$।<br>তাই $O$ থেকে $A$ **দক্ষিণ দিকে $11\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">দক্ষিণ ২৬ - উত্তর ১৫ = দক্ষিণ ১১</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">O থেকে A = দক্ষিণ দিকে ১১ km</text></svg>"
  },
  {
    question: "বিন্দু $P$ থেকে শুরু করে, একজন ব্যক্তি উত্তর দিকে $31\\text{ km}$ যায়। তারপর সে বামে ঘুরে $42\\text{ km}$ যায়, এরপর বামে ঘুরে $31\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $13\\text{ km}$ গিয়ে বিন্দু $B$-এ থামে। শুরুর বিন্দু $P$ থেকে শেষ বিন্দু $B$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পশ্চিম দিকে $55\\text{ km}$",
      "পূর্ব দিকে $55\\text{ km}$",
      "উত্তর দিকে $55\\text{ km}$",
      "দক্ষিণ দিকে $55\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $P(0, 0)$।<br>১. উত্তর $31\\text{ km}$ $\\rightarrow$ $(0, 31)$।<br>২. বামে (পশ্চিম) $42\\text{ km}$ $\\rightarrow$ $(-42, 31)$।<br>৩. বামে (দক্ষিণ) $31\\text{ km}$ $\\rightarrow$ $(-42, 0)$।<br>৪. ডানে (পশ্চিম) $13\\text{ km}$ $\\rightarrow$ বিন্দু $B(-55, 0)$।<br>শুরুর বিন্দু $P(0, 0)$ থেকে শেষ বিন্দু $B(-55, 0)$ **পশ্চিম দিকে $55\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"185,85 185,40 105,40 105,85 75,85\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"185\" y1=\"85\" x2=\"75\" y2=\"85\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"185\" cy=\"85\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"75\" cy=\"85\" r=\"3\" fill=\"#dc2626\"/><text x=\"189\" y=\"89\" font-size=\"10\" fill=\"#2563eb\">P</text><text x=\"68\" y=\"78\" font-size=\"10\" fill=\"#dc2626\">B</text><text x=\"115\" y=\"100\" font-size=\"10\" fill=\"#16a34a\">55 km (পশ্চিম)</text></svg>",
    trick: "• উত্তর $31$ ও দক্ষিণ $31$ বাতিল।<br>• পশ্চিম: $42 + 13 = 55\\text{ km}$।<br>তাই $P$ থেকে $B$ **পশ্চিম দিকে $55\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট পশ্চিম = ৪২ + ১৩ = ৫৫ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">P থেকে B = পশ্চিম দিকে ৫৫ km</text></svg>"
  },
  {
    question: "বিন্দু $Q$ থেকে শুরু করে, একজন ব্যক্তি দক্ষিণ দিকে $44\\text{ km}$ যায়। তারপর সে বামে ঘুরে $29\\text{ km}$ যায়, এরপর বামে ঘুরে $44\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $12\\text{ km}$ গিয়ে বিন্দু $C$-এ থামে। শুরুর বিন্দু $Q$ থেকে শেষ বিন্দু $C$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পূর্ব দিকে $17\\text{ km}$",
      "পশ্চিম দিকে $17\\text{ km}$",
      "উত্তর দিকে $17\\text{ km}$",
      "দক্ষিণ দিকে $17\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $Q(0, 0)$।<br>১. দক্ষিণ $44\\text{ km}$ $\\rightarrow$ $(0, -44)$।<br>২. বামে (পূর্ব) $29\\text{ km}$ $\\rightarrow$ $(29, -44)$।<br>৩. বামে (উত্তর) $44\\text{ km}$ $\\rightarrow$ $(29, 0)$।<br>৪. বামে (পশ্চিম) $12\\text{ km}$ $\\rightarrow$ বিন্দু $C(17, 0)$।<br>শুরুর বিন্দু $Q(0, 0)$ থেকে শেষ বিন্দু $C(17, 0)$ **পূর্ব দিকে $17\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"70,35 70,95 135,95 135,35 105,35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"70\" y1=\"35\" x2=\"105\" y2=\"35\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"70\" cy=\"35\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"105\" cy=\"35\" r=\"3\" fill=\"#dc2626\"/><text x=\"58\" y=\"32\" font-size=\"10\" fill=\"#2563eb\">Q</text><text x=\"102\" y=\"28\" font-size=\"10\" fill=\"#dc2626\">C</text><text x=\"75\" y=\"50\" font-size=\"10\" fill=\"#16a34a\">17 km (পূর্ব)</text></svg>",
    trick: "• দক্ষিণ $44$ ও উত্তর $44$ বাতিল।<br>• পূর্ব $29$, পশ্চিম $12$ $\\rightarrow$ নিট পূর্ব $= 17\\text{ km}$।<br>তাই $Q$ থেকে $C$ **পূর্ব দিকে $17\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">পূর্ব ২৯ - পশ্চিম ১২ = পূর্ব ১৭</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">Q থেকে C = পূর্ব দিকে ১৭ km</text></svg>"
  },
  {
    question: "বিন্দু $R$ থেকে শুরু করে, একজন ব্যক্তি পূর্ব দিকে $53\\text{ km}$ যায়। তারপর সে বামে ঘুরে $39\\text{ km}$ যায়, এরপর বামে ঘুরে $53\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $14\\text{ km}$ গিয়ে বিন্দু $D$-এ থামে। শুরুর বিন্দু $R$ থেকে শেষ বিন্দু $D$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "উত্তর দিকে $25\\text{ km}$",
      "দক্ষিণ দিকে $25\\text{ km}$",
      "পূর্ব দিকে $25\\text{ km}$",
      "পশ্চিম দিকে $25\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $R(0, 0)$।<br>১. পূর্ব $53\\text{ km}$ $\\rightarrow$ $(53, 0)$।<br>২. বামে (উত্তর) $39\\text{ km}$ $\\rightarrow$ $(53, 39)$।<br>৩. বামে (পশ্চিম) $53\\text{ km}$ $\\rightarrow$ $(0, 39)$।<br>৪. বামে (দক্ষিণ) $14\\text{ km}$ $\\rightarrow$ বিন্দু $D(0, 25)$।<br>শুরুর বিন্দু $R(0, 0)$ থেকে শেষ বিন্দু $D(0, 25)$ **উত্তর দিকে $25\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"80,105 160,105 160,30 80,30 80,62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"80\" y1=\"105\" x2=\"80\" y2=\"62\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"80\" cy=\"105\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"80\" cy=\"62\" r=\"3\" fill=\"#dc2626\"/><text x=\"66\" y=\"110\" font-size=\"10\" fill=\"#2563eb\">R</text><text x=\"66\" y=\"65\" font-size=\"10\" fill=\"#dc2626\">D</text><text x=\"85\" y=\"88\" font-size=\"10\" fill=\"#16a34a\">25 km (উত্তর)</text></svg>",
    trick: "• পূর্ব $53$ ও পশ্চিম $53$ বাতিল।<br>• উত্তর $39$, দক্ষিণ $14$ $\\rightarrow$ নিট উত্তর $= 25\\text{ km}$।<br>তাই $R$ থেকে $D$ **উত্তর দিকে $25\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">উত্তর ৩৯ - দক্ষিণ ১৪ = উত্তর ২৫</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">R থেকে D = উত্তর দিকে ২৫ km</text></svg>"
  },
  {
    question: "বিন্দু $S$ থেকে শুরু করে, একজন ব্যক্তি পশ্চিম দিকে $43\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $32\\text{ km}$ যায়, এরপর ডানে ঘুরে $43\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $11\\text{ km}$ গিয়ে বিন্দু $E$-এ থামে। শুরুর বিন্দু $S$ থেকে শেষ বিন্দু $E$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "উত্তর দিকে $21\\text{ km}$",
      "দক্ষিণ দিকে $21\\text{ km}$",
      "পূর্ব দিকে $21\\text{ km}$",
      "পশ্চিম দিকে $21\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $S(0, 0)$।<br>১. পশ্চিম $43\\text{ km}$ $\\rightarrow$ $(-43, 0)$।<br>২. ডানে (উত্তর) $32\\text{ km}$ $\\rightarrow$ $(-43, 32)$।<br>৩. ডানে (পূর্ব) $43\\text{ km}$ $\\rightarrow$ $(0, 32)$।<br>৪. ডানে (দক্ষিণ) $11\\text{ km}$ $\\rightarrow$ বিন্দু $E(0, 21)$।<br>শুরুর বিন্দু $S(0, 0)$ থেকে শেষ বিন্দু $E(0, 21)$ **উত্তর দিকে $21\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"150,105 80,105 80,30 150,30 150,65\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"150\" y1=\"105\" x2=\"150\" y2=\"65\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"150\" cy=\"105\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"150\" cy=\"65\" r=\"3\" fill=\"#dc2626\"/><text x=\"155\" y=\"110\" font-size=\"10\" fill=\"#2563eb\">S</text><text x=\"155\" y=\"68\" font-size=\"10\" fill=\"#dc2626\">E</text><text x=\"155\" y=\"88\" font-size=\"10\" fill=\"#16a34a\">21 km (উত্তর)</text></svg>",
    trick: "• পশ্চিম $43$ ও পূর্ব $43$ বাতিল।<br>• উত্তর $32$, দক্ষিণ $11$ $\\rightarrow$ নিট উত্তর $= 21\\text{ km}$।<br>তাই $S$ থেকে $E$ **উত্তর দিকে $21\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">উত্তর ৩২ - দক্ষিণ ১১ = উত্তর ২১</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">S থেকে E = উত্তর দিকে ২১ km</text></svg>"
  },
  {
    question: "বিন্দু $T$ থেকে শুরু করে, একজন ব্যক্তি উত্তর দিকে $47\\text{ km}$ যায়। তারপর সে বামে ঘুরে $35\\text{ km}$ যায়, এরপর বামে ঘুরে $47\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $17\\text{ km}$ গিয়ে বিন্দু $F$-এ থামে। শুরুর বিন্দু $T$ থেকে শেষ বিন্দু $F$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পশ্চিম দিকে $18\\text{ km}$",
      "পূর্ব দিকে $18\\text{ km}$",
      "উত্তর দিকে $18\\text{ km}$",
      "দক্ষিণ দিকে $18\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $T(0, 0)$।<br>১. উত্তর $47\\text{ km}$ $\\rightarrow$ $(0, 47)$।<br>২. বামে (পশ্চিম) $35\\text{ km}$ $\\rightarrow$ $(-35, 47)$।<br>৩. বামে (দক্ষিণ) $47\\text{ km}$ $\\rightarrow$ $(-35, 0)$।<br>৪. বামে (পূর্ব) $17\\text{ km}$ $\\rightarrow$ বিন্দু $F(-18, 0)$।<br>শুরুর বিন্দু $T(0, 0)$ থেকে শেষ বিন্দু $F(-18, 0)$ **পশ্চিম দিকে $18\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"165,90 165,30 95,30 95,90 130,90\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"165\" y1=\"90\" x2=\"130\" y2=\"90\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"165\" cy=\"90\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"130\" cy=\"90\" r=\"3\" fill=\"#dc2626\"/><text x=\"170\" y=\"94\" font-size=\"10\" fill=\"#2563eb\">T</text><text x=\"122\" y=\"105\" font-size=\"10\" fill=\"#dc2626\">F</text><text x=\"132\" y=\"83\" font-size=\"10\" fill=\"#16a34a\">18 km (পশ্চিম)</text></svg>",
    trick: "• উত্তর $47$ ও দক্ষিণ $47$ বাতিল।<br>• পশ্চিম $35$, পূর্ব $17$ $\\rightarrow$ নিট পশ্চিম $= 18\\text{ km}$।<br>তাই $T$ থেকে $F$ **পশ্চিম দিকে $18\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">পশ্চিম ৩৫ - পূর্ব ১৭ = পশ্চিম ১৮</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">T থেকে F = পশ্চিম দিকে ১৮ km</text></svg>"
  },
  {
    question: "বিন্দু $U$ থেকে শুরু করে, একজন ব্যক্তি পূর্ব দিকে $31\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $43\\text{ km}$ যায়, এরপর ডানে ঘুরে $31\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $19\\text{ km}$ গিয়ে বিন্দু $G$-এ থামে। শুরুর বিন্দু $U$ থেকে শেষ বিন্দু $G$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "দক্ষিণ দিকে $24\\text{ km}$",
      "উত্তর দিকে $24\\text{ km}$",
      "পূর্ব দিকে $24\\text{ km}$",
      "পশ্চিম দিকে $24\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $U(0, 0)$।<br>১. পূর্ব $31\\text{ km}$ $\\rightarrow$ $(31, 0)$।<br>২. ডানে (দক্ষিণ) $43\\text{ km}$ $\\rightarrow$ $(31, -43)$।<br>৩. ডানে (পশ্চিম) $31\\text{ km}$ $\\rightarrow$ $(0, -43)$।<br>৪. ডানে (উত্তর) $19\\text{ km}$ $\\rightarrow$ বিন্দু $G(0, -24)$।<br>শুরুর বিন্দু $U(0, 0)$ থেকে শেষ বিন্দু $G(0, -24)$ **দক্ষিণ দিকে $24\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"80,30 150,30 150,100 80,100 80,68\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"80\" y1=\"30\" x2=\"80\" y2=\"68\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"80\" cy=\"30\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"80\" cy=\"68\" r=\"3\" fill=\"#dc2626\"/><text x=\"66\" y=\"28\" font-size=\"10\" fill=\"#2563eb\">U</text><text x=\"66\" y=\"72\" font-size=\"10\" fill=\"#dc2626\">G</text><text x=\"85\" y=\"52\" font-size=\"10\" fill=\"#16a34a\">24 km (দক্ষিণ)</text></svg>",
    trick: "• পূর্ব $31$ ও পশ্চিম $31$ বাতিল।<br>• দক্ষিণ $43$, উত্তর $19$ $\\rightarrow$ নিট দক্ষিণ $= 24\\text{ km}$।<br>তাই $U$ থেকে $G$ **দক্ষিণ দিকে $24\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">দক্ষিণ ৪৩ - উত্তর ১৯ = দক্ষিণ ২৪</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">U থেকে G = দক্ষিণ দিকে ২৪ km</text></svg>"
  },
  {
    question: "বিন্দু $V$ থেকে শুরু করে, একজন ব্যক্তি পশ্চিম দিকে $47\\text{ km}$ যায়। তারপর সে বামে ঘুরে $23\\text{ km}$ যায়, এরপর বামে ঘুরে $47\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $17\\text{ km}$ গিয়ে বিন্দু $H$-এ থামে। শুরুর বিন্দু $V$ থেকে শেষ বিন্দু $H$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "দক্ষিণ দিকে $40\\text{ km}$",
      "উত্তর দিকে $40\\text{ km}$",
      "পূর্ব দিকে $40\\text{ km}$",
      "পশ্চিম দিকে $40\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $V(0, 0)$।<br>১. পশ্চিম $47\\text{ km}$ $\\rightarrow$ $(-47, 0)$।<br>২. বামে (দক্ষিণ) $23\\text{ km}$ $\\rightarrow$ $(-47, -23)$।<br>৩. বামে (পূর্ব) $47\\text{ km}$ $\\rightarrow$ $(0, -23)$।<br>৪. ডানে (দক্ষিণ) $17\\text{ km}$ $\\rightarrow$ বিন্দু $H(0, -40)$।<br>শুরুর বিন্দু $V(0, 0)$ থেকে শেষ বিন্দু $H(0, -40)$ **দক্ষিণ দিকে $40\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"150,25 80,25 80,65 150,65 150,100\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"150\" y1=\"25\" x2=\"150\" y2=\"100\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"150\" cy=\"25\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"150\" cy=\"100\" r=\"3\" fill=\"#dc2626\"/><text x=\"155\" y=\"28\" font-size=\"10\" fill=\"#2563eb\">V</text><text x=\"155\" y=\"104\" font-size=\"10\" fill=\"#dc2626\">H</text><text x=\"155\" y=\"66\" font-size=\"10\" fill=\"#16a34a\">40 km (দক্ষিণ)</text></svg>",
    trick: "• পশ্চিম $47$ ও পূর্ব $47$ বাতিল।<br>• দক্ষিণ: $23 + 17 = 40\\text{ km}$।<br>তাই $V$ থেকে $H$ **দক্ষিণ দিকে $40\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট দক্ষিণ = ২৩ + ১৭ = ৪০ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">V থেকে H = দক্ষিণ দিকে ৪০ km</text></svg>"
  },
  {
    question: "বিন্দু $W$ থেকে শুরু করে, একজন ব্যক্তি দক্ষিণ দিকে $39\\text{ km}$ যায়। তারপর সে বামে ঘুরে $27\\text{ km}$ যায়, এরপর বামে ঘুরে $39\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $11\\text{ km}$ গিয়ে বিন্দু $J$-এ থামে। শুরুর বিন্দু $W$ থেকে শেষ বিন্দু $J$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পূর্ব দিকে $16\\text{ km}$",
      "পশ্চিম দিকে $16\\text{ km}$",
      "উত্তর দিকে $16\\text{ km}$",
      "দক্ষিণ দিকে $16\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $W(0, 0)$।<br>১. দক্ষিণ $39\\text{ km}$ $\\rightarrow$ $(0, -39)$।<br>২. বামে (পূর্ব) $27\\text{ km}$ $\\rightarrow$ $(27, -39)$।<br>৩. বামে (উত্তর) $39\\text{ km}$ $\\rightarrow$ $(27, 0)$।<br>৪. বামে (পশ্চিম) $11\\text{ km}$ $\\rightarrow$ বিন্দু $J(16, 0)$।<br>শুরুর বিন্দু $W(0, 0)$ থেকে শেষ বিন্দু $J(16, 0)$ **পূর্ব দিকে $16\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"70,35 70,95 135,95 135,35 102,35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"70\" y1=\"35\" x2=\"102\" y2=\"35\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"70\" cy=\"35\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"102\" cy=\"35\" r=\"3\" fill=\"#dc2626\"/><text x=\"58\" y=\"32\" font-size=\"10\" fill=\"#2563eb\">W</text><text x=\"98\" y=\"28\" font-size=\"10\" fill=\"#dc2626\">J</text><text x=\"74\" y=\"50\" font-size=\"10\" fill=\"#16a34a\">16 km (পূর্ব)</text></svg>",
    trick: "• দক্ষিণ $39$ ও উত্তর $39$ বাতিল।<br>• পূর্ব $27$, পশ্চিম $11$ $\\rightarrow$ নিট পূর্ব $= 16\\text{ km}$।<br>তাই $W$ থেকে $J$ **পূর্ব দিকে $16\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">পূর্ব ২৭ - পশ্চিম ১১ = পূর্ব ১৬</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">W থেকে J = পূর্ব দিকে ১৬ km</text></svg>"
  },
  {
    question: "বিন্দু $X$ থেকে শুরু করে, একজন ব্যক্তি উত্তর দিকে $58\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $23\\text{ km}$ যায়, এরপর ডানে ঘুরে $58\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $12\\text{ km}$ গিয়ে বিন্দু $K$-এ থামে। শুরুর বিন্দু $X$ থেকে শেষ বিন্দু $K$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পূর্ব দিকে $35\\text{ km}$",
      "পশ্চিম দিকে $35\\text{ km}$",
      "উত্তর দিকে $35\\text{ km}$",
      "দক্ষিণ দিকে $35\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $X(0, 0)$।<br>১. উত্তর $58\\text{ km}$ $\\rightarrow$ $(0, 58)$।<br>২. ডানে (পূর্ব) $23\\text{ km}$ $\\rightarrow$ $(23, 58)$।<br>৩. ডানে (দক্ষিণ) $58\\text{ km}$ $\\rightarrow$ $(23, 0)$।<br>৪. বামে (পূর্ব) $12\\text{ km}$ $\\rightarrow$ বিন্দু $K(35, 0)$।<br>শুরুর বিন্দু $X(0, 0)$ থেকে শেষ বিন্দু $K(35, 0)$ **পূর্ব দিকে $35\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"75,85 75,30 120,30 120,85 150,85\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"75\" y1=\"85\" x2=\"150\" y2=\"85\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"75\" cy=\"85\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"150\" cy=\"85\" r=\"3\" fill=\"#dc2626\"/><text x=\"65\" y=\"100\" font-size=\"10\" fill=\"#2563eb\">X</text><text x=\"148\" y=\"100\" font-size=\"10\" fill=\"#dc2626\">K</text><text x=\"95\" y=\"102\" font-size=\"10\" fill=\"#16a34a\">35 km (পূর্ব)</text></svg>",
    trick: "• উত্তর $58$ ও দক্ষিণ $58$ বাতিল।<br>• পূর্ব: $23 + 12 = 35\\text{ km}$।<br>তাই $X$ থেকে $K$ **পূর্ব দিকে $35\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট পূর্ব = ২৩ + ১২ = ৩৫ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">X থেকে K = পূর্ব দিকে ৩৫ km</text></svg>"
  },
  {
    question: "বিন্দু $Y$ থেকে শুরু করে, একজন ব্যক্তি পূর্ব দিকে $51\\text{ km}$ যায়। তারপর সে বামে ঘুরে $29\\text{ km}$ যায়, এরপর বামে ঘুরে $51\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $16\\text{ km}$ গিয়ে বিন্দু $L$-এ থামে। শুরুর বিন্দু $Y$ থেকে শেষ বিন্দু $L$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "উত্তর দিকে $45\\text{ km}$",
      "দক্ষিণ দিকে $45\\text{ km}$",
      "পূর্ব দিকে $45\\text{ km}$",
      "পশ্চিম দিকে $45\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $Y(0, 0)$।<br>১. পূর্ব $51\\text{ km}$ $\\rightarrow$ $(51, 0)$।<br>২. বামে (উত্তর) $29\\text{ km}$ $\\rightarrow$ $(51, 29)$।<br>৩. বামে (পশ্চিম) $51\\text{ km}$ $\\rightarrow$ $(0, 29)$।<br>৪. ডানে (উত্তর) $16\\text{ km}$ $\\rightarrow$ বিন্দু $L(0, 45)$।<br>শুরুর বিন্দু $Y(0, 0)$ থেকে শেষ বিন্দু $L(0, 45)$ **উত্তর দিকে $45\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"80,105 155,105 155,60 80,60 80,25\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"80\" y1=\"105\" x2=\"80\" y2=\"25\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"80\" cy=\"105\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"80\" cy=\"25\" r=\"3\" fill=\"#dc2626\"/><text x=\"66\" y=\"110\" font-size=\"10\" fill=\"#2563eb\">Y</text><text x=\"66\" y=\"28\" font-size=\"10\" fill=\"#dc2626\">L</text><text x=\"85\" y=\"78\" font-size=\"10\" fill=\"#16a34a\">45 km (উত্তর)</text></svg>",
    trick: "• পূর্ব $51$ ও পশ্চিম $51$ বাতিল।<br>• উত্তর: $29 + 16 = 45\\text{ km}$।<br>তাই $Y$ থেকে $L$ **উত্তর দিকে $45\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট উত্তর = ২৯ + ১৬ = ৪৫ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">Y থেকে L = উত্তর দিকে ৪৫ km</text></svg>"
  },
  {
    question: "বিন্দু $Z$ থেকে শুরু করে, একজন ব্যক্তি পশ্চিম দিকে $34\\text{ km}$ যায়। তারপর সে বামে ঘুরে $21\\text{ km}$ যায়, এরপর বামে ঘুরে $34\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $9\\text{ km}$ গিয়ে বিন্দু $M$-এ থামে। শুরুর বিন্দু $Z$ থেকে শেষ বিন্দু $M$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "দক্ষিণ দিকে $12\\text{ km}$",
      "উত্তর দিকে $12\\text{ km}$",
      "পূর্ব দিকে $12\\text{ km}$",
      "পশ্চিম দিকে $12\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $Z(0, 0)$।<br>১. পশ্চিম $34\\text{ km}$ $\\rightarrow$ $(-34, 0)$।<br>২. বামে (দক্ষিণ) $21\\text{ km}$ $\\rightarrow$ $(-34, -21)$।<br>৩. বামে (পূর্ব) $34\\text{ km}$ $\\rightarrow$ $(0, -21)$।<br>৪. বামে (উত্তর) $9\\text{ km}$ $\\rightarrow$ বিন্দু $M(0, -12)$।<br>শুরুর বিন্দু $Z(0, 0)$ থেকে শেষ বিন্দু $M(0, -12)$ **দক্ষিণ দিকে $12\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"150,30 85,30 85,95 150,95 150,62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"62\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"150\" cy=\"30\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"150\" cy=\"62\" r=\"3\" fill=\"#dc2626\"/><text x=\"155\" y=\"34\" font-size=\"10\" fill=\"#2563eb\">Z</text><text x=\"155\" y=\"65\" font-size=\"10\" fill=\"#dc2626\">M</text><text x=\"155\" y=\"50\" font-size=\"10\" fill=\"#16a34a\">12 km (দক্ষিণ)</text></svg>",
    trick: "• পশ্চিম $34$ ও পূর্ব $34$ বাতিল।<br>• দক্ষিণ $21$, উত্তর $9$ $\\rightarrow$ নিট দক্ষিণ $= 12\\text{ km}$।<br>তাই $Z$ থেকে $M$ **দক্ষিণ দিকে $12\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">দক্ষিণ ২১ - উত্তর ৯ = দক্ষিণ ১২</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">Z থেকে M = দক্ষিণ দিকে ১২ km</text></svg>"
  },
  {
    question: "বিন্দু $A$ থেকে শুরু করে, একজন ব্যক্তি দক্ষিণ দিকে $27\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $33\\text{ km}$ যায়, এরপর ডানে ঘুরে $27\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $15\\text{ km}$ গিয়ে বিন্দু $N$-এ থামে। শুরুর বিন্দু $A$ থেকে শেষ বিন্দু $N$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পশ্চিম দিকে $18\\text{ km}$",
      "পূর্ব দিকে $18\\text{ km}$",
      "উত্তর দিকে $18\\text{ km}$",
      "দক্ষিণ দিকে $18\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $A(0, 0)$।<br>১. দক্ষিণ $27\\text{ km}$ $\\rightarrow$ $(0, -27)$।<br>২. ডানে (পশ্চিম) $33\\text{ km}$ $\\rightarrow$ $(-33, -27)$।<br>৩. ডানে (উত্তর) $27\\text{ km}$ $\\rightarrow$ $(-33, 0)$।<br>৪. ডানে (পূর্ব) $15\\text{ km}$ $\\rightarrow$ বিন্দু $N(-18, 0)$।<br>শুরুর বিন্দু $A(0, 0)$ থেকে শেষ বিন্দু $N(-18, 0)$ **পশ্চিম দিকে $18\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"165,45 165,95 95,95 95,45 128,45\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"165\" y1=\"45\" x2=\"128\" y2=\"45\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"165\" cy=\"45\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"128\" cy=\"45\" r=\"3\" fill=\"#dc2626\"/><text x=\"170\" y=\"49\" font-size=\"10\" fill=\"#2563eb\">A</text><text x=\"122\" y=\"38\" font-size=\"10\" fill=\"#dc2626\">N</text><text x=\"132\" y=\"60\" font-size=\"10\" fill=\"#16a34a\">18 km (পশ্চিম)</text></svg>",
    trick: "• দক্ষিণ $27$ ও উত্তর $27$ বাতিল।<br>• পশ্চিম $33$, পূর্ব $15$ $\\rightarrow$ নিট পশ্চিম $= 18\\text{ km}$।<br>তাই $A$ থেকে $N$ **পশ্চিম দিকে $18\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">পশ্চিম ৩৩ - পূর্ব ১৫ = পশ্চিম ১৮</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">A থেকে N = পশ্চিম দিকে ১৮ km</text></svg>"
  },
  {
    question: "বিন্দু $B$ থেকে শুরু করে, একজন ব্যক্তি উত্তর দিকে $37\\text{ km}$ যায়। তারপর সে বামে ঘুরে $28\\text{ km}$ যায়, এরপর বামে ঘুরে $37\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $11\\text{ km}$ গিয়ে বিন্দু $O$-এ থামে। শুরুর বিন্দু $B$ থেকে শেষ বিন্দু $O$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পশ্চিম দিকে $39\\text{ km}$",
      "পূর্ব দিকে $39\\text{ km}$",
      "উত্তর দিকে $39\\text{ km}$",
      "দক্ষিণ দিকে $39\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $B(0, 0)$।<br>১. উত্তর $37\\text{ km}$ $\\rightarrow$ $(0, 37)$।<br>২. বামে (পশ্চিম) $28\\text{ km}$ $\\rightarrow$ $(-28, 37)$।<br>৩. বামে (দক্ষিণ) $37\\text{ km}$ $\\rightarrow$ $(-28, 0)$।<br>৪. ডানে (পশ্চিম) $11\\text{ km}$ $\\rightarrow$ বিন্দু $O(-39, 0)$।<br>শুরুর বিন্দু $B(0, 0)$ থেকে শেষ বিন্দু $O(-39, 0)$ **পশ্চিম দিকে $39\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"175,85 175,40 115,40 115,85 80,85\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"175\" y1=\"85\" x2=\"80\" y2=\"85\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"175\" cy=\"85\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"80\" cy=\"85\" r=\"3\" fill=\"#dc2626\"/><text x=\"180\" y=\"89\" font-size=\"10\" fill=\"#2563eb\">B</text><text x=\"72\" y=\"78\" font-size=\"10\" fill=\"#dc2626\">O</text><text x=\"115\" y=\"100\" font-size=\"10\" fill=\"#16a34a\">39 km (পশ্চিম)</text></svg>",
    trick: "• উত্তর $37$ ও দক্ষিণ $37$ বাতিল।<br>• পশ্চিম: $28 + 11 = 39\\text{ km}$।<br>তাই $B$ থেকে $O$ **পশ্চিম দিকে $39\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট পশ্চিম = ২৮ + ১১ = ৩৯ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">B থেকে O = পশ্চিম দিকে ৩৯ km</text></svg>"
  },
  {
    question: "বিন্দু $C$ থেকে শুরু করে, একজন ব্যক্তি পূর্ব দিকে $39\\text{ km}$ যায়। তারপর সে বামে ঘুরে $25\\text{ km}$ যায়, এরপর বামে ঘুরে $39\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $13\\text{ km}$ গিয়ে বিন্দু $P$-এ থামে। শুরুর বিন্দু $C$ থেকে শেষ বিন্দু $P$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "উত্তর দিকে $12\\text{ km}$",
      "দক্ষিণ দিকে $12\\text{ km}$",
      "পূর্ব দিকে $12\\text{ km}$",
      "পশ্চিম দিকে $12\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $C(0, 0)$।<br>১. পূর্ব $39\\text{ km}$ $\\rightarrow$ $(39, 0)$।<br>২. বামে (উত্তর) $25\\text{ km}$ $\\rightarrow$ $(39, 25)$।<br>৩. বামে (পশ্চিম) $39\\text{ km}$ $\\rightarrow$ $(0, 25)$।<br>৪. বামে (দক্ষিণ) $13\\text{ km}$ $\\rightarrow$ বিন্দু $P(0, 12)$।<br>শুরুর বিন্দু $C(0, 0)$ থেকে শেষ বিন্দু $P(0, 12)$ **উত্তর দিকে $12\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"80,105 150,105 150,35 80,35 80,68\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"80\" y1=\"105\" x2=\"80\" y2=\"68\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"80\" cy=\"105\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"80\" cy=\"68\" r=\"3\" fill=\"#dc2626\"/><text x=\"66\" y=\"110\" font-size=\"10\" fill=\"#2563eb\">C</text><text x=\"66\" y=\"72\" font-size=\"10\" fill=\"#dc2626\">P</text><text x=\"85\" y=\"90\" font-size=\"10\" fill=\"#16a34a\">12 km (উত্তর)</text></svg>",
    trick: "• পূর্ব $39$ ও পশ্চিম $39$ বাতিল।<br>• উত্তর $25$, দক্ষিণ $13$ $\\rightarrow$ নিট উত্তর $= 12\\text{ km}$।<br>তাই $C$ থেকে $P$ **উত্তর দিকে $12\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">উত্তর ২৫ - দক্ষিণ ১৩ = উত্তর ১২</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">C থেকে P = উত্তর দিকে ১২ km</text></svg>"
  },
  {
    question: "বিন্দু $D$ থেকে শুরু করে, একজন ব্যক্তি পশ্চিম দিকে $45\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $35\\text{ km}$ যায়, এরপর ডানে ঘুরে $45\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $17\\text{ km}$ গিয়ে বিন্দু $Q$-এ থামে। শুরুর বিন্দু $D$ থেকে শেষ বিন্দু $Q$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "উত্তর দিকে $18\\text{ km}$",
      "দক্ষিণ দিকে $18\\text{ km}$",
      "পূর্ব দিকে $18\\text{ km}$",
      "পশ্চিম দিকে $18\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $D(0, 0)$।<br>১. পশ্চিম $45\\text{ km}$ $\\rightarrow$ $(-45, 0)$।<br>২. ডানে (উত্তর) $35\\text{ km}$ $\\rightarrow$ $(-45, 35)$।<br>৩. ডানে (পূর্ব) $45\\text{ km}$ $\\rightarrow$ $(0, 35)$।<br>৪. ডানে (দক্ষিণ) $17\\text{ km}$ $\\rightarrow$ বিন্দু $Q(0, 18)$।<br>শুরুর বিন্দু $D(0, 0)$ থেকে শেষ বিন্দু $Q(0, 18)$ **উত্তর দিকে $18\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"150,105 80,105 80,25 150,25 150,62\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"150\" y1=\"105\" x2=\"150\" y2=\"62\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"150\" cy=\"105\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"150\" cy=\"62\" r=\"3\" fill=\"#dc2626\"/><text x=\"155\" y=\"110\" font-size=\"10\" fill=\"#2563eb\">D</text><text x=\"155\" y=\"65\" font-size=\"10\" fill=\"#dc2626\">Q</text><text x=\"155\" y=\"88\" font-size=\"10\" fill=\"#16a34a\">18 km (উত্তর)</text></svg>",
    trick: "• পশ্চিম $45$ ও পূর্ব $45$ বাতিল।<br>• উত্তর $35$, দক্ষিণ $17$ $\\rightarrow$ নিট উত্তর $= 18\\text{ km}$।<br>তাই $D$ থেকে $Q$ **উত্তর দিকে $18\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">উত্তর ৩৫ - দক্ষিণ ১৭ = উত্তর ১৮</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">D থেকে Q = উত্তর দিকে ১৮ km</text></svg>"
  },
  {
    question: "বিন্দু $E$ থেকে শুরু করে, একজন ব্যক্তি দক্ষিণ দিকে $49\\text{ km}$ যায়। তারপর সে বামে ঘুরে $23\\text{ km}$ যায়, এরপর বামে ঘুরে $49\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $14\\text{ km}$ গিয়ে বিন্দু $R$-এ থামে। শুরুর বিন্দু $E$ থেকে শেষ বিন্দু $R$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পূর্ব দিকে $37\\text{ km}$",
      "পশ্চিম দিকে $37\\text{ km}$",
      "উত্তর দিকে $37\\text{ km}$",
      "দক্ষিণ দিকে $37\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $E(0, 0)$।<br>১. দক্ষিণ $49\\text{ km}$ $\\rightarrow$ $(0, -49)$।<br>২. বামে (পূর্ব) $23\\text{ km}$ $\\rightarrow$ $(23, -49)$।<br>৩. বামে (উত্তর) $49\\text{ km}$ $\\rightarrow$ $(23, 0)$।<br>৪. ডানে (পূর্ব) $14\\text{ km}$ $\\rightarrow$ বিন্দু $R(37, 0)$।<br>শুরুর বিন্দু $E(0, 0)$ থেকে শেষ বিন্দু $R(37, 0)$ **পূর্ব দিকে $37\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"70,35 70,95 115,95 115,35 150,35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"70\" y1=\"35\" x2=\"150\" y2=\"35\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"70\" cy=\"35\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"150\" cy=\"35\" r=\"3\" fill=\"#dc2626\"/><text x=\"58\" y=\"32\" font-size=\"10\" fill=\"#2563eb\">E</text><text x=\"148\" y=\"28\" font-size=\"10\" fill=\"#dc2626\">R</text><text x=\"95\" y=\"50\" font-size=\"10\" fill=\"#16a34a\">37 km (পূর্ব)</text></svg>",
    trick: "• দক্ষিণ $49$ ও উত্তর $49$ বাতিল।<br>• পূর্ব: $23 + 14 = 37\\text{ km}$।<br>তাই $E$ থেকে $R$ **পূর্ব দিকে $37\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট পূর্ব = ২৩ + ১৪ = ৩৭ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">E থেকে R = পূর্ব দিকে ৩৭ km</text></svg>"
  },
  {
    question: "বিন্দু $F$ থেকে শুরু করে, একজন ব্যক্তি উত্তর দিকে $41\\text{ km}$ যায়। তারপর সে বামে ঘুরে $29\\text{ km}$ যায়, এরপর বামে ঘুরে $41\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $13\\text{ km}$ গিয়ে বিন্দু $S$-এ থামে। শুরুর বিন্দু $F$ থেকে শেষ বিন্দু $S$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পশ্চিম দিকে $16\\text{ km}$",
      "পূর্ব দিকে $16\\text{ km}$",
      "উত্তর দিকে $16\\text{ km}$",
      "দক্ষিণ দিকে $16\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $F(0, 0)$।<br>১. উত্তর $41\\text{ km}$ $\\rightarrow$ $(0, 41)$।<br>২. বামে (পশ্চিম) $29\\text{ km}$ $\\rightarrow$ $(-29, 41)$।<br>৩. বামে (দক্ষিণ) $41\\text{ km}$ $\\rightarrow$ $(-29, 0)$।<br>৪. বামে (পূর্ব) $13\\text{ km}$ $\\rightarrow$ বিন্দু $S(-16, 0)$।<br>শুরুর বিন্দু $F(0, 0)$ থেকে শেষ বিন্দু $S(-16, 0)$ **পশ্চিম দিকে $16\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"165,90 165,30 100,30 100,90 132,90\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"165\" y1=\"90\" x2=\"132\" y2=\"90\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"165\" cy=\"90\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"132\" cy=\"90\" r=\"3\" fill=\"#dc2626\"/><text x=\"170\" y=\"94\" font-size=\"10\" fill=\"#2563eb\">F</text><text x=\"125\" y=\"105\" font-size=\"10\" fill=\"#dc2626\">S</text><text x=\"134\" y=\"83\" font-size=\"10\" fill=\"#16a34a\">16 km (পশ্চিম)</text></svg>",
    trick: "• উত্তর $41$ ও দক্ষিণ $41$ বাতিল।<br>• পশ্চিম $29$, পূর্ব $13$ $\\rightarrow$ নিট পশ্চিম $= 16\\text{ km}$।<br>তাই $F$ থেকে $S$ **পশ্চিম দিকে $16\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">পশ্চিম ২৯ - পূর্ব ১৩ = পশ্চিম ১৬</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">F থেকে S = পশ্চিম দিকে ১৬ km</text></svg>"
  },
  {
    question: "বিন্দু $G$ থেকে শুরু করে, একজন ব্যক্তি পূর্ব দিকে $29\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $37\\text{ km}$ যায়, এরপর ডানে ঘুরে $29\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $15\\text{ km}$ গিয়ে বিন্দু $T$-এ থামে। শুরুর বিন্দু $G$ থেকে শেষ বিন্দু $T$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "দক্ষিণ দিকে $52\\text{ km}$",
      "উত্তর দিকে $52\\text{ km}$",
      "পূর্ব দিকে $52\\text{ km}$",
      "পশ্চিম দিকে $52\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $G(0, 0)$।<br>১. পূর্ব $29\\text{ km}$ $\\rightarrow$ $(29, 0)$।<br>২. ডানে (দক্ষিণ) $37\\text{ km}$ $\\rightarrow$ $(29, -37)$।<br>৩. ডানে (পশ্চিম) $29\\text{ km}$ $\\rightarrow$ $(0, -37)$।<br>৪. বামে (দক্ষিণ) $15\\text{ km}$ $\\rightarrow$ বিন্দু $T(0, -52)$।<br>শুরুর বিন্দু $G(0, 0)$ থেকে শেষ বিন্দু $T(0, -52)$ **দক্ষিণ দিকে $52\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"80,22 145,22 145,75 80,75 80,105\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"80\" y1=\"22\" x2=\"80\" y2=\"105\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"80\" cy=\"22\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"80\" cy=\"105\" r=\"3\" fill=\"#dc2626\"/><text x=\"66\" y=\"25\" font-size=\"10\" fill=\"#2563eb\">G</text><text x=\"66\" y=\"109\" font-size=\"10\" fill=\"#dc2626\">T</text><text x=\"85\" y=\"65\" font-size=\"10\" fill=\"#16a34a\">52 km (দক্ষিণ)</text></svg>",
    trick: "• পূর্ব $29$ ও পশ্চিম $29$ বাতিল।<br>• দক্ষিণ: $37 + 15 = 52\\text{ km}$।<br>তাই $G$ থেকে $T$ **দক্ষিণ দিকে $52\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট দক্ষিণ = ৩৭ + ১৫ = ৫২ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">G থেকে T = দক্ষিণ দিকে ৫২ km</text></svg>"
  },
  {
    question: "বিন্দু $H$ থেকে শুরু করে, একজন ব্যক্তি পশ্চিম দিকে $49\\text{ km}$ যায়। তারপর সে বামে ঘুরে $31\\text{ km}$ যায়, এরপর বামে ঘুরে $49\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $14\\text{ km}$ গিয়ে বিন্দু $U$-এ থামে। শুরুর বিন্দু $H$ থেকে শেষ বিন্দু $U$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "দক্ষিণ দিকে $17\\text{ km}$",
      "উত্তর দিকে $17\\text{ km}$",
      "পূর্ব দিকে $17\\text{ km}$",
      "পশ্চিম দিকে $17\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $H(0, 0)$।<br>১. পশ্চিম $49\\text{ km}$ $\\rightarrow$ $(-49, 0)$।<br>২. বামে (দক্ষিণ) $31\\text{ km}$ $\\rightarrow$ $(-49, -31)$।<br>৩. বামে (পূর্ব) $49\\text{ km}$ $\\rightarrow$ $(0, -31)$।<br>৪. বামে (উত্তর) $14\\text{ km}$ $\\rightarrow$ বিন্দু $U(0, -17)$।<br>শুরুর বিন্দু $H(0, 0)$ থেকে শেষ বিন্দু $U(0, -17)$ **দক্ষিণ দিকে $17\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"150,30 80,30 80,98 150,98 150,65\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"150\" y1=\"30\" x2=\"150\" y2=\"65\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"150\" cy=\"30\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"150\" cy=\"65\" r=\"3\" fill=\"#dc2626\"/><text x=\"155\" y=\"34\" font-size=\"10\" fill=\"#2563eb\">H</text><text x=\"155\" y=\"68\" font-size=\"10\" fill=\"#dc2626\">U</text><text x=\"155\" y=\"50\" font-size=\"10\" fill=\"#16a34a\">17 km (দক্ষিণ)</text></svg>",
    trick: "• পশ্চিম $49$ ও পূর্ব $49$ বাতিল।<br>• দক্ষিণ $31$, উত্তর $14$ $\\rightarrow$ নিট দক্ষিণ $= 17\\text{ km}$।<br>তাই $H$ থেকে $U$ **দক্ষিণ দিকে $17\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">দক্ষিণ ৩১ - উত্তর ১৪ = দক্ষিণ ১৭</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">H থেকে U = দক্ষিণ দিকে ১৭ km</text></svg>"
  },
  {
    question: "বিন্দু $J$ থেকে শুরু করে, একজন ব্যক্তি দক্ষিণ দিকে $35\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $28\\text{ km}$ যায়, এরপর ডানে ঘুরে $35\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $9\\text{ km}$ গিয়ে বিন্দু $V$-এ থামে। শুরুর বিন্দু $J$ থেকে শেষ বিন্দু $V$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পশ্চিম দিকে $19\\text{ km}$",
      "পূর্ব দিকে $19\\text{ km}$",
      "উত্তর দিকে $19\\text{ km}$",
      "দক্ষিণ দিকে $19\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $J(0, 0)$।<br>১. দক্ষিণ $35\\text{ km}$ $\\rightarrow$ $(0, -35)$।<br>২. ডানে (পশ্চিম) $28\\text{ km}$ $\\rightarrow$ $(-28, -35)$।<br>৩. ডানে (উত্তর) $35\\text{ km}$ $\\rightarrow$ $(-28, 0)$।<br>৪. ডানে (পূর্ব) $9\\text{ km}$ $\\rightarrow$ বিন্দু $V(-19, 0)$।<br>শুরুর বিন্দু $J(0, 0)$ থেকে শেষ বিন্দু $V(-19, 0)$ **পশ্চিম দিকে $19\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"165,45 165,95 95,95 95,45 130,45\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"165\" y1=\"45\" x2=\"130\" y2=\"45\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"165\" cy=\"45\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"130\" cy=\"45\" r=\"3\" fill=\"#dc2626\"/><text x=\"170\" y=\"49\" font-size=\"10\" fill=\"#2563eb\">J</text><text x=\"122\" y=\"38\" font-size=\"10\" fill=\"#dc2626\">V</text><text x=\"132\" y=\"60\" font-size=\"10\" fill=\"#16a34a\">19 km (পশ্চিম)</text></svg>",
    trick: "• দক্ষিণ $35$ ও উত্তর $35$ বাতিল।<br>• পশ্চিম $28$, পূর্ব $9$ $\\rightarrow$ নিট পশ্চিম $= 19\\text{ km}$।<br>তাই $J$ থেকে $V$ **পশ্চিম দিকে $19\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">পশ্চিম ২৮ - পূর্ব ৯ = পশ্চিম ১৯</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">J থেকে V = পশ্চিম দিকে ১৯ km</text></svg>"
  },
  {
    question: "বিন্দু $K$ থেকে শুরু করে, একজন ব্যক্তি উত্তর দিকে $54\\text{ km}$ যায়। তারপর সে বামে ঘুরে $32\\text{ km}$ যায়, এরপর বামে ঘুরে $54\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $16\\text{ km}$ গিয়ে বিন্দু $W$-এ থামে। শুরুর বিন্দু $K$ থেকে শেষ বিন্দু $W$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "পশ্চিম দিকে $48\\text{ km}$",
      "পূর্ব দিকে $48\\text{ km}$",
      "উত্তর দিকে $48\\text{ km}$",
      "দক্ষিণ দিকে $48\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $K(0, 0)$।<br>১. উত্তর $54\\text{ km}$ $\\rightarrow$ $(0, 54)$।<br>২. বামে (পশ্চিম) $32\\text{ km}$ $\\rightarrow$ $(-32, 54)$।<br>৩. বামে (দক্ষিণ) $54\\text{ km}$ $\\rightarrow$ $(-32, 0)$।<br>৪. ডানে (পশ্চিম) $16\\text{ km}$ $\\rightarrow$ বিন্দু $W(-48, 0)$।<br>শুরুর বিন্দু $K(0, 0)$ থেকে শেষ বিন্দু $W(-48, 0)$ **পশ্চিম দিকে $48\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"175,85 175,35 110,35 110,85 75,85\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"175\" y1=\"85\" x2=\"75\" y2=\"85\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"175\" cy=\"85\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"75\" cy=\"85\" r=\"3\" fill=\"#dc2626\"/><text x=\"180\" y=\"89\" font-size=\"10\" fill=\"#2563eb\">K</text><text x=\"68\" y=\"78\" font-size=\"10\" fill=\"#dc2626\">W</text><text x=\"115\" y=\"100\" font-size=\"10\" fill=\"#16a34a\">48 km (পশ্চিম)</text></svg>",
    trick: "• উত্তর $54$ ও দক্ষিণ $54$ বাতিল।<br>• পশ্চিম: $32 + 16 = 48\\text{ km}$।<br>তাই $K$ থেকে $W$ **পশ্চিম দিকে $48\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">নিট পশ্চিম = ৩২ + ১৬ = ৪৮ km</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">K থেকে W = পশ্চিম দিকে ৪৮ km</text></svg>"
  },
  {
    question: "বিন্দু $L$ থেকে শুরু করে, একজন ব্যক্তি পূর্ব দিকে $33\\text{ km}$ যায়। তারপর সে বামে ঘুরে $27\\text{ km}$ যায়, এরপর বামে ঘুরে $33\\text{ km}$ যায়। সবশেষে সে বামে ঘুরে $11\\text{ km}$ গিয়ে বিন্দু $X$-এ থামে। শুরুর বিন্দু $L$ থেকে শেষ বিন্দু $X$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "উত্তর দিকে $16\\text{ km}$",
      "দক্ষিণ দিকে $16\\text{ km}$",
      "পূর্ব দিকে $16\\text{ km}$",
      "পশ্চিম দিকে $16\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $L(0, 0)$।<br>১. পূর্ব $33\\text{ km}$ $\\rightarrow$ $(33, 0)$।<br>২. বামে (উত্তর) $27\\text{ km}$ $\\rightarrow$ $(33, 27)$।<br>৩. বামে (পশ্চিম) $33\\text{ km}$ $\\rightarrow$ $(0, 27)$।<br>৪. বামে (দক্ষিণ) $11\\text{ km}$ $\\rightarrow$ বিন্দু $X(0, 16)$।<br>শুরুর বিন্দু $L(0, 0)$ থেকে শেষ বিন্দু $X(0, 16)$ **উত্তর দিকে $16\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"80,105 150,105 150,30 80,30 80,68\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"80\" y1=\"105\" x2=\"80\" y2=\"68\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"80\" cy=\"105\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"80\" cy=\"68\" r=\"3\" fill=\"#dc2626\"/><text x=\"66\" y=\"110\" font-size=\"10\" fill=\"#2563eb\">L</text><text x=\"66\" y=\"72\" font-size=\"10\" fill=\"#dc2626\">X</text><text x=\"85\" y=\"90\" font-size=\"10\" fill=\"#16a34a\">16 km (উত্তর)</text></svg>",
    trick: "• পূর্ব $33$ ও পশ্চিম $33$ বাতিল।<br>• উত্তর $27$, দক্ষিণ $11$ $\\rightarrow$ নিট উত্তর $= 16\\text{ km}$।<br>তাই $L$ থেকে $X$ **উত্তর দিকে $16\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">উত্তর ২৭ - দক্ষিণ ১১ = উত্তর ১৬</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">L থেকে X = উত্তর দিকে ১৬ km</text></svg>"
  },
  {
    question: "বিন্দু $M$ থেকে শুরু করে, একজন ব্যক্তি পশ্চিম দিকে $52\\text{ km}$ যায়। তারপর সে ডানে ঘুরে $29\\text{ km}$ যায়, এরপর ডানে ঘুরে $52\\text{ km}$ যায়। সবশেষে সে ডানে ঘুরে $13\\text{ km}$ গিয়ে বিন্দু $Y$-এ থামে। শুরুর বিন্দু $M$ থেকে শেষ বিন্দু $Y$ সবচেয়ে কম কত দূরত্বে এবং কোন দিকে অবস্থিত? (সব মোড়ই $90^{\\circ}$ কোণে)",
    options: [
      "উত্তর দিকে $16\\text{ km}$",
      "দক্ষিণ দিকে $16\\text{ km}$",
      "পূর্ব দিকে $16\\text{ km}$",
      "পশ্চিম দিকে $16\\text{ km}$"
    ],
    answer: 0,
    explanation: "ধরি $M(0, 0)$।<br>১. পশ্চিম $52\\text{ km}$ $\\rightarrow$ $(-52, 0)$।<br>২. ডানে (উত্তর) $29\\text{ km}$ $\\rightarrow$ $(-52, 29)$।<br>৩. ডানে (পূর্ব) $52\\text{ km}$ $\\rightarrow$ $(0, 29)$।<br>৪. ডানে (দক্ষিণ) $13\\text{ km}$ $\\rightarrow$ বিন্দু $Y(0, 16)$।<br>শুরুর বিন্দু $M(0, 0)$ থেকে শেষ বিন্দু $Y(0, 16)$ **উত্তর দিকে $16\\text{ km}$** দূরে অবস্থিত।<br><svg viewBox=\"0 0 260 130\" width=\"260\" height=\"130\"><polyline points=\"150,105 80,105 80,25 150,25 150,68\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"150\" y1=\"105\" x2=\"150\" y2=\"68\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/><circle cx=\"150\" cy=\"105\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"150\" cy=\"68\" r=\"3\" fill=\"#dc2626\"/><text x=\"155\" y=\"110\" font-size=\"10\" fill=\"#2563eb\">M</text><text x=\"155\" y=\"72\" font-size=\"10\" fill=\"#dc2626\">Y</text><text x=\"155\" y=\"90\" font-size=\"10\" fill=\"#16a34a\">16 km (উত্তর)</text></svg>",
    trick: "• পশ্চিম $52$ ও পূর্ব $52$ বাতিল।<br>• উত্তর $29$, দক্ষিণ $13$ $\\rightarrow$ নিট উত্তর $= 16\\text{ km}$।<br>তাই $M$ থেকে $Y$ **উত্তর দিকে $16\\text{ km}$**।<br><svg viewBox=\"0 0 220 80\" width=\"220\" height=\"80\"><rect x=\"10\" y=\"12\" width=\"200\" height=\"56\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\"/><text x=\"20\" y=\"34\" font-size=\"11\" fill=\"#0f172a\">উত্তর ২৯ - দক্ষিণ ১৩ = উত্তর ১৬</text><text x=\"20\" y=\"54\" font-size=\"11\" fill=\"#16a34a\">M থেকে Y = উত্তর দিকে ১৬ km</text></svg>"
  }
];