// Title | Artist | Year of first release. Facts only: no audio or artwork is bundled.
const RAW = `
Johnny B. Goode|Chuck Berry|1958
What'd I Say|Ray Charles|1959
At Last|Etta James|1960
Stand by Me|Ben E. King|1961
Love Me Do|The Beatles|1962
Ring of Fire|Johnny Cash|1963
Be My Baby|The Ronettes|1963
The House of the Rising Sun|The Animals|1964
My Girl|The Temptations|1964
(I Can't Get No) Satisfaction|The Rolling Stones|1965
Like a Rolling Stone|Bob Dylan|1965
Good Vibrations|The Beach Boys|1966
Respect|Aretha Franklin|1967
Light My Fire|The Doors|1967
Hey Jude|The Beatles|1968
Born to Be Wild|Steppenwolf|1968
Fortunate Son|Creedence Clearwater Revival|1969
I Want You Back|The Jackson 5|1969
Bridge over Troubled Water|Simon & Garfunkel|1970
Paranoid|Black Sabbath|1970
Imagine|John Lennon|1971
What's Going On|Marvin Gaye|1971
Superstition|Stevie Wonder|1972
Rocket Man|Elton John|1972
Jolene|Dolly Parton|1973
Smoke on the Water|Deep Purple|1972
Waterloo|ABBA|1974
Bohemian Rhapsody|Queen|1975
Dancing Queen|ABBA|1976
Hotel California|Eagles|1976
Stayin' Alive|Bee Gees|1977
I Feel Love|Donna Summer|1977
Heroes|David Bowie|1977
Roxanne|The Police|1978
September|Earth, Wind & Fire|1978
Heart of Glass|Blondie|1978
Le Freak|Chic|1978
Highway to Hell|AC/DC|1979
London Calling|The Clash|1979
Don't Stop 'Til You Get Enough|Michael Jackson|1979
Back in Black|AC/DC|1980
Love Will Tear Us Apart|Joy Division|1980
Super Trouper|ABBA|1980
Tainted Love|Soft Cell|1981
Under Pressure|Queen & David Bowie|1981
Don't Stop Believin'|Journey|1981
Africa|Toto|1982
Eye of the Tiger|Survivor|1982
Billie Jean|Michael Jackson|1982
Blue Monday|New Order|1983
Sweet Dreams (Are Made of This)|Eurythmics|1983
Every Breath You Take|The Police|1983
Girls Just Want to Have Fun|Cyndi Lauper|1983
99 Luftballons|Nena|1983
Purple Rain|Prince|1984
Take On Me|a-ha|1984
Wake Me Up Before You Go-Go|Wham!|1984
Smalltown Boy|Bronski Beat|1984
Running Up That Hill|Kate Bush|1985
Money for Nothing|Dire Straits|1985
Livin' on a Prayer|Bon Jovi|1986
Walk This Way|Run-DMC & Aerosmith|1986
The Final Countdown|Europe|1986
Never Gonna Give You Up|Rick Astley|1987
Sweet Child o' Mine|Guns N' Roses|1987
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston|1987
Fast Car|Tracy Chapman|1988
Like a Prayer|Madonna|1989
Personal Jesus|Depeche Mode|1989
Enjoy the Silence|Depeche Mode|1990
Wind of Change|Scorpions|1990
U Can't Touch This|MC Hammer|1990
Nothing Compares 2 U|Sinead O'Connor|1990
Smells Like Teen Spirit|Nirvana|1991
Losing My Religion|R.E.M.|1991
Enter Sandman|Metallica|1991
Rhythm Is a Dancer|Snap!|1992
Creep|Radiohead|1992
Killing in the Name|Rage Against the Machine|1992
What Is Love|Haddaway|1993
Juicy|The Notorious B.I.G.|1994
Zombie|The Cranberries|1994
Buddy Holly|Weezer|1994
Wonderwall|Oasis|1995
Gangsta's Paradise|Coolio|1995
Common People|Pulp|1995
Wannabe|Spice Girls|1996
Killing Me Softly With His Song|Fugees|1996
Bitter Sweet Symphony|The Verve|1997
Around the World|Daft Punk|1997
Barbie Girl|Aqua|1997
Torn|Natalie Imbruglia|1997
...Baby One More Time|Britney Spears|1998
Believe|Cher|1998
No Scrubs|TLC|1999
I Want It That Way|Backstreet Boys|1999
Blue (Da Ba Dee)|Eiffel 65|1998
All the Small Things|blink-182|1999
Yellow|Coldplay|2000
Stan|Eminem|2000
In the End|Linkin Park|2000
Ms. Jackson|Outkast|2000
Can't Get You Out of My Head|Kylie Minogue|2001
Family Affair|Mary J. Blige|2001
Lose Yourself|Eminem|2002
Complicated|Avril Lavigne|2002
Seven Nation Army|The White Stripes|2003
Crazy in Love|Beyonce|2003
Hey Ya!|Outkast|2003
In Da Club|50 Cent|2003
Mr. Brightside|The Killers|2003
Toxic|Britney Spears|2003
Take Me Out|Franz Ferdinand|2004
Boulevard of Broken Dreams|Green Day|2004
Durch den Monsun|Tokio Hotel|2005
Hung Up|Madonna|2005
Feel Good Inc.|Gorillaz|2005
Crazy|Gnarls Barkley|2006
Rehab|Amy Winehouse|2006
Umbrella|Rihanna|2007
Haus am See|Peter Fox|2008
Viva la Vida|Coldplay|2008
Poker Face|Lady Gaga|2008
I Gotta Feeling|The Black Eyed Peas|2009
Empire State of Mind|JAY-Z & Alicia Keys|2009
Dog Days Are Over|Florence + The Machine|2008
Rolling in the Deep|Adele|2010
Firework|Katy Perry|2010
Dancing On My Own|Robyn|2010
Somebody That I Used to Know|Gotye & Kimbra|2011
Midnight City|M83|2011
Video Games|Lana Del Rey|2011
Tage wie diese|Die Toten Hosen|2012
Gangnam Style|PSY|2012
Thrift Shop|Macklemore & Ryan Lewis|2012
Get Lucky|Daft Punk & Pharrell Williams|2013
Royals|Lorde|2013
Wake Me Up|Avicii|2013
Take Me to Church|Hozier|2013
Shake It Off|Taylor Swift|2014
Uptown Funk|Mark Ronson & Bruno Mars|2014
Chandelier|Sia|2014
Hello|Adele|2015
Hotline Bling|Drake|2015
Can't Feel My Face|The Weeknd|2015
One Dance|Drake|2016
HUMBLE.|Kendrick Lamar|2017
Shape of You|Ed Sheeran|2017
Despacito|Luis Fonsi & Daddy Yankee|2017
thank u, next|Ariana Grande|2018
This Is America|Childish Gambino|2018
bad guy|Billie Eilish|2019
Blinding Lights|The Weeknd|2019
Old Town Road|Lil Nas X|2018
Don't Start Now|Dua Lipa|2019
Dynamite|BTS|2020
WAP|Cardi B & Megan Thee Stallion|2020
drivers license|Olivia Rodrigo|2021
Heat Waves|Glass Animals|2020
MONTERO (Call Me By Your Name)|Lil Nas X|2021
Beggin'|Maneskin|2017
As It Was|Harry Styles|2022
Anti-Hero|Taylor Swift|2022
Flowers|Miley Cyrus|2023
Vampire|Olivia Rodrigo|2023
Espresso|Sabrina Carpenter|2024
BIRDS OF A FEATHER|Billie Eilish|2024
Not Like Us|Kendrick Lamar|2024
`;

const LINK = /^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?track\/([A-Za-z0-9]{22})(?:[/?#].*)?$/;
const URI = /^spotify:track:([A-Za-z0-9]{22})$/;

/** Returns a clean track link, or null when the text is not a Spotify track. */
export function trackLink(text) {
  const m = LINK.exec(text) || URI.exec(text);
  return m ? `https://open.spotify.com/track/${m[1]}` : null;
}

/** Parse "Title | Artist | Year | optional Spotify track link", one song per line. */
export function parseDeck(text, thisYear = new Date().getFullYear()) {
  const songs = [], errors = [], seen = new Set();
  text.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    const [title, artist, y, link] = line.split('|').map((s) => s.trim());
    const year = /^\d{4}$/.test(y || '') ? Number(y) : 0;
    const fail = (why) => errors.push(`Line ${i + 1}: ${why}`);
    if (!title || !artist) return fail('needs a title and an artist, split by |');
    if (year < 1860 || year > thisYear) return fail('needs a four-digit year that has already happened');
    let track = null;
    if (link && !(track = trackLink(link))) return fail('the link is not a Spotify track link');
    const key = `${title}|${artist}`.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    songs.push({ title, artist, year, ...(track && { link: track }) });
  });
  return { songs, errors };
}

/** Exact track when the deck has one, otherwise a Spotify search for it. */
export const spotifyUrl = (s) =>
  s.link || `https://open.spotify.com/search/${encodeURIComponent(`${s.title} ${s.artist}`)}`;

export const DECK = parseDeck(RAW).songs;
