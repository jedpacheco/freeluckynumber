// Schedule facts read from the Florida Lottery draw-games FAQ and the operators' watch pages.
// Cash4Life is omitted on purpose: it ended as a Florida draw game in February 2026.
export const FLORIDA_DRAW_GAMES = "https://floridalottery.com/games/draw-games";
export const FLORIDA_DRAW_FAQ = "https://floridalottery.com/help/faqs/draw-games-faq";
export const FLORIDA_HISTORY = "https://floridalottery.com/games/winning-numbers/history";
export const FLORIDA_YOUTUBE = "https://www.youtube.com/@floridalottery";
export const POWERBALL_WATCH = "https://www.powerball.com/watch-drawing";
export const MEGA_WATCH = "https://www.megamillions.com/Winning-Numbers/Watch-Latest-Draw.aspx";
export const PLAY_RESPONSIBLY = "https://floridalottery.com/play-responsibly";
export const ADMIT_IT_VANITY = "888-ADMIT-IT";
export const ADMIT_IT_DIGITS = "888-236-4848";
export const ADMIT_IT_TEL = "tel:+18882364848";

export const drawSchedule = [
  {
    game: "Powerball",
    when: "Monday, Wednesday, and Saturday",
    time: "10:59 p.m. ET",
    where: "Powerball watch page, live on those nights",
    href: POWERBALL_WATCH
  },
  {
    game: "Mega Millions",
    when: "Tuesday and Friday",
    time: "11:00 p.m. ET",
    where: "Mega Millions watch page",
    href: MEGA_WATCH
  },
  {
    game: "Florida Lotto",
    when: "Wednesday and Saturday",
    time: "11:15 p.m. ET",
    where: "Official Florida Lottery drawings on their site and YouTube channel",
    href: FLORIDA_DRAW_GAMES
  },
  {
    game: "Jackpot Triple Play",
    when: "Tuesday and Friday",
    time: "11:15 p.m. ET",
    where: "Official Florida Lottery drawings on their site and YouTube channel",
    href: FLORIDA_DRAW_GAMES
  },
  {
    game: "Fantasy 5",
    when: "Every day, midday and evening",
    time: "1:05 p.m. and 11:15 p.m. ET",
    where: "Official Florida Lottery drawings on their site and YouTube channel",
    href: FLORIDA_DRAW_GAMES
  },
  {
    game: "Pick 2, Pick 3, Pick 4, and Pick 5",
    when: "Every day, midday and evening",
    time: "1:30 p.m. and 9:45 p.m. ET",
    where: "Official Florida Lottery drawings on their site and YouTube channel",
    href: FLORIDA_DRAW_GAMES
  },
  {
    game: "Cash Pop",
    when: "Every day, five drawings",
    time: "8:45 a.m., 11:45 a.m., 2:45 p.m., 6:45 p.m., and 11:45 p.m. ET",
    where: "Official Florida Lottery drawings on their site and YouTube channel",
    href: FLORIDA_DRAW_GAMES
  }
];

export const floridaOnlyGames = [
  "Florida Lotto",
  "Fantasy 5",
  "Pick 2",
  "Pick 3",
  "Pick 4",
  "Pick 5",
  "Jackpot Triple Play",
  "Cash Pop"
];

export function floridaGamesList() {
  const games = floridaOnlyGames;
  if (games.length < 2) return games.join("");
  return `${games.slice(0, -1).join(", ")}, and ${games[games.length - 1]}`;
}
