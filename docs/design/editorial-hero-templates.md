# Editorial Hero Templates

The shared page hero lives in `src/app/components/EditorialHero.tsx`.

Use the `template` prop to select the treatment:

| Template | Best for | Image visibility | Page height |
| --- | --- | --- | --- |
| `balanced` | Default service, project, directory, and content pages | Clear image with readable text overlay | Medium |
| `image-led` | Pages where the photo should carry more of the design | Highest image visibility | Tall |
| `compact` | Utility pages or pages where users need to reach content quickly | Moderate image visibility | Shortest |

Example:

```tsx
<EditorialHero
  eyebrow={category.eyebrow}
  title={category.title}
  summary={category.summary}
  image={category.image}
  template="image-led"
/>
```

Current default: `balanced`.
