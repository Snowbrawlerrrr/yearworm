# Yearworm

A music timeline party game for two or more people around one screen. Someone plays a song, you decide where it belongs in your row of songs, and the first row to reach the target wins.

Yearworm is an original game with its own name, artwork, rules text and song list. It runs in the browser with no server, account or build step.

## Playing with Spotify

The game opens each song in the Spotify app the players already have. There are two ways to do it:

- **Spotify on this device:** the DJ taps "Open in Spotify", starts the song and comes back to the game.
- **Scan with the DJ's phone:** the game shows a QR code, and the song plays on the DJ's phone.

The built-in list opens a Spotify search for the title and artist, so the DJ plays the top result. In your own list, add a track link to open an exact recording.

There is no Spotify login or in-page player. That would need Spotify's developer platform, and the [Spotify Developer Policy](https://developer.spotify.com/policy) does not allow games to be built on it.

## Your own songs

Choose "My own list" and write one song per line. The link is optional.

```
Title | Artist | Year | https://open.spotify.com/track/...
```

To change the built-in list, edit `deck.js`.

## Run it locally

```
npm start    # http://localhost:8000 (needs Python 3)
npm test     # rules and deck tests (needs Node 20 or later)
```

## Hosting

The files are static. On GitHub, open Settings, then Pages, and deploy from the `main` branch root.

## Credits

- [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase, MIT licence
- [Bricolage Grotesque](https://github.com/ateliertriay/bricolage), SIL Open Font License (`vendor/bricolage-LICENSE.txt`)

Yearworm has no connection to Spotify.
