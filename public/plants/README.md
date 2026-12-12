# Plant photos

Drop your product photos here, one folder per plant, named by the plant's
`slug` (the same slug used in `src/data/plants.ts`).

```
public/plants/
  wild-columbine/
    1.jpg
    2.jpg
    3.jpg
  cardinal-flower/
    1.jpg
    ...
```

Then, in `src/data/plants.ts`, set that plant's `photoCount` to the number of
photos you added (e.g. `photoCount: 3`). The product page will show them
automatically, alongside the line-art illustration.
`1.jpg` is also the photo on the plant's card on the Home and Plants pages.

- Any web image format works (`.jpg`, `.png`, `.webp`). If you use a different
  extension, update the filename in `src/components/ProductGallery.tsx`.
- Roughly square-ish or portrait photos look best in the gallery frame.
- Until you add photos, the page gracefully shows the black-outline drawing with
  a "Photographs coming soon" note.

> **Alt text and credits:** the photos here now are licensed stock photos. Their
> alt text, photographer, source and license are listed in
> `src/data/photos.ts`, and the gallery shows the credit under each photo.
> When you replace one with your own, change its entry there to just
> `{ alt: "..." }` so it stops crediting the old photographer.
