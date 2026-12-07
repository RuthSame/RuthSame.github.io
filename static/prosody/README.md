# Prosody viewer data

Use the Hugo shortcode in a Markdown article:

```go-html-template
{{</* prosody "jiangchengzi" */>}}
```

The shortcode loads `static/prosody/data/<id>.json`.

## Data shape

- `title`: display title.
- `sourceNote`: editorial note shown above the text.
- `annotationStatus`: optional status note.
- `lines`: ordered display lines. Keep meaningful phrase/line breaks here; the viewer does not re-segment syntax.
- `marks`: optional per-character annotations. `index` is the zero-based Unicode character index in the complete line string (including punctuation).

A mark may contain:
- `tone`: 中古四声（平、上、去、入）
- `pingze`: 平 or 仄. This is explicit data; the viewer does not infer it from Mandarin pronunciation.
- `isRhyme`: true for a rhyme-bearing character.
- `rhymeGroup`: a human-assigned rhyme-group label, such as A or B.
- `reading`, `source`, `certainty`: optional reading, reference, and confidence note.

Example mark:

```json
{ "index": 6, "tone": "入", "pingze": "仄", "isRhyme": true, "rhymeGroup": "A", "source": "待补韵书依据" }
```

The viewer only displays supplied annotations. It does not determine historical readings, rhyme categories, tune patterns, or syntactic grouping.
