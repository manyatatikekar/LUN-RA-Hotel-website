/**
 * Photography registry. All photographs are from Unsplash (https://unsplash.com,
 * Unsplash License — free to use). Replace with the property's own photography
 * before launch; keeping a single registry makes that a one-file change.
 */
export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position for cover crops */
  focus?: string;
};

const p = (
  name: string,
  alt: string,
  width: number,
  height: number,
  focus?: string,
): Photo => ({ src: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/${name}.jpg`, alt, width, height, focus });

export const img = {
  arrival: p("arrival", "Resort buildings above an infinity edge at sunset, with sun loungers along a stone terrace", 2400, 1600, "40% 50%"),
  entrance: p("entrance", "A reflecting pool lined with terracotta urns and palms leading to garden pavilions", 2400, 1600, "50% 55%"),
  lounge: p("lounge", "A calm lounge with a grey sofa, timber table and leather ottomans beside tall glazing", 2400, 1266, "50% 60%"),
  terrace: p("terrace", "A timber terrace with a bed and two chairs overlooking a mountain lake at sunrise", 2400, 1600, "50% 60%"),
  destination: p("destination", "Draped cabanas beside an infinity pool at dusk, with the sea beyond", 2400, 3106, "50% 62%"),
  suite: p("suite", "A suite with a floating bed, a glass-walled bathroom and wide views", 2400, 1600, "50% 50%"),
  roomWood: p("room-wood", "A warm timber guest room with a low bed and garden-facing windows", 2400, 1600),
  roomDark: p("room-dark", "A guest room with dark timber panelling and a softly lit bed", 2400, 1800),
  roomSun: p("room-sun", "A sunlit bedroom with timber floors and a bench at the foot of the bed", 2400, 1600),
  poolMountain: p("pool-mountain", "A turquoise pool with thatched pavilions below forested mountains", 2400, 1600),
  lodgePool: p("lodge-pool", "A timber lodge with a curved pool and cushioned loungers", 2400, 1600),
  duskPool: p("dusk-pool", "A pool reflecting a resort pavilion at dusk", 2400, 2400),
  restaurant: p("restaurant", "A restaurant interior with timber screens, warm lighting and set tables", 2400, 1600),
  dish: p("dish", "A plated dish and wine glasses on a candlelit table", 2400, 1600),
  diningTop: p("dining-top", "Tables laid for dinner in a room with a geometric floor, seen from above", 2400, 3603),
  bath: p("bath", "A freestanding stone bath beside a palm in a quiet bathroom", 2400, 1600, "50% 60%"),
  massage: p("massage", "A therapist applying oil during a massage treatment", 2400, 1600),
  palmsDusk: p("palms-dusk", "Palms silhouetted against a dusk sky above a softly lit pool", 2400, 1603),
  infinity: p("infinity", "A guest in an infinity pool looking out to a calm sea", 2400, 3600),
  courtyard: p("courtyard", "A courtyard hotel with arched balconies around a palm-lined pool", 2400, 3200),
  duskWhite: p("dusk-white", "White architecture and palms against a lilac sky above a still pool", 2400, 1600),
} satisfies Record<string, Photo>;
