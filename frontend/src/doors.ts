// Indholdet bag hver låge. Ret frit i teksterne.
export type DoorContent = { emoji: string; title: string; text: string }

export const DOOR_CONTENT: Record<number, DoorContent> = {
  1: {
    emoji: '❤️',
    title: 'Hjerternes fest',
    text: 'Glædelig 1. december skat. Julen er hjerternes fest. Du kan derfor forvente søde noter, tjenester, minder og spiselige ting de næste 24 dage ❤️',
  },
  2: {
    emoji: '💌',
    title: '3 ting jeg elsker ved dig',
    text: 'Din humor, Din perfekte krop, Din kærlighed og omsorg ❤️',
  },
  3: { emoji: '💆', title: 'Dagens gave', text: '10 minutters massage! Indløs den, når du har lyst.' },
  4: {
    emoji: '⛔',
    title: 'Kalenderen stopper',
    text: 'Du har ikke åbnet lågerne på de rigtige dage. Kalenderen stopper derfor. Desværre.',
  },
}

/** Tom låge: den kan åbnes, men der er intet bag den. */
const EMPTY_DOOR: DoorContent = { emoji: '', title: '', text: '' }

// Låge 5-24 står tomme.
for (let day = 5; day <= 24; day++) DOOR_CONTENT[day] = EMPTY_DOOR

export function isEmptyDoor(content: DoorContent): boolean {
  return !content.title && !content.text
}

/** Adventsgaverne (fysiske gaver), nøglet efter søndag 1-4. Ret teksterne frit. */
export const ADVENT_CONTENT: Record<number, DoorContent> = {
  1: { emoji: '🎁', title: 'Gave til 1. advent', text: 'Der ligger en gave til dig! Kig i vindueskarmen.' },
  2: { emoji: '🎁', title: 'Gave til 2. advent', text: 'Der ligger en gave til dig! Kig i skabet i entréen.' },
  3: { emoji: '🎁', title: 'Gave til 3. advent', text: 'Der ligger en gave til dig! Kig under din hovedpude.' },
  4: { emoji: '🎁', title: 'Gave til 4. advent', text: 'Den sidste adventsgave! Kig bag sofaen.' },
}

/** Fast, blandet rækkefølge af lågerne i gitteret. */
export const DOOR_ORDER = [
  7, 15, 2, 21, 11, 4, 18, 9, 24, 13, 1, 20, 6, 16, 23, 3, 10, 19, 14, 5, 22, 8, 17, 12,
]
