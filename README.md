# One Year of Us

A mobile-first anniversary site for Aditi. This is a static Vite site; there is no backend or upload storage.

## Add the personal media

- `public/photos/adu1.jpg` through `public/photos/adu16.jpg`: the 16 album photos.
- `public/audio/voice.m4a`: the personal anniversary recording. Export it as AAC in an M4A container for mobile playback.
- `public/audio/songs1.mp3` through `public/audio/songs6.mp3`: the background songs, in the order below. Use audio you have permission to host; the repo does not include song files.

| File | Track |
| --- | --- |
| `songs1.mp3` | Jaan Ho Meri |
| `songs2.mp3` | Khat |
| `songs3.mp3` | Pyari Amaanat |
| `songs4.mp3` | Main Rang Sharbaton Ka |
| `songs5.mp3` | august |
| `songs6.mp3` | Until I Found You |

The first tap on a surprise tries to start the music because mobile browsers block sound on page load. The bottom control also lets visitors start, mute, or skip the music. Music keeps playing between sections; it pauses while the voice note plays and resumes afterward if still enabled. Local previews are temporary and are not published.

## Deploy on Vercel from GitHub

1. Push the project and the media files you want to share to GitHub.
2. In Vercel, create a project by importing that repository and select the **Vite** framework preset.
3. Use `pnpm build` as the build command and `dist` as the output directory. No environment variables or rewrites are needed.
4. Test the deployed link on a phone. The deployed media files are directly accessible to visitors with access to the site.

Run `pnpm exec tsc --noEmit && pnpm build` to check the project locally.
