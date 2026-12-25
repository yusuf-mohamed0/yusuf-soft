# Brand guide

Everything visual starts from one drawing: `art/portrait-original.png`. If a new image could not sit on the same page as that drawing, it does not belong.

## Idea

Software that holds together. The mark is a three-way joint: three bars, each resting on the next. Take one away and the others fall. The website follows the founder through one day of work and ends by locking the three bars.

## Logo

| Use | File in `logo/` |
| --- | --- |
| White or light grey background | `lockup-en-color`, `lockup-ar-color` |
| Black background | `lockup-*-reversed` |
| Yellow background | `lockup-*-on-yellow` |
| One-colour printing | `lockup-*-black`, `lockup-*-white` |
| Small square spaces | `favicon`, `app-icon`, `mark-*` |

- The website is in English only. Its header shows the mark alone, the full name appears once, large, on the page.
- Use the Arabic lockup on Arabic material and the English one on English material, not both together.
- Leave clear space around it equal to the width of one bar.
- Minimum height is 20 px on screen and 6 mm in print. Below that, use the mark alone.
- Do not redraw, tilt, outline, recolour or add effects to it.

## Colour

| Name | Value | Use |
| --- | --- | --- |
| Ink | `#141212` | Text, outlines, dark sections |
| Sun | `#FDBE14` | Large fields, main button |
| White | `#FFFFFF` | Main background |
| Paper grey | `#ECECEA` | A quiet field between stronger ones |
| Soft ink | `#55504A` | Secondary text on white |

Text on yellow is always ink. Yellow text on white is too faint to read, so never use it.

## Scenery and icons

Buildings, objects and icons are drawn like the bulb, window, rocket and mug of the portrait: uneven black ink, dry-brush shadow, flat yellow, white highlights. No plain line drawings and no colour outside the palette. A building shows what its owner sells. Client colours appear only on their own screens.

## Voice

We lead and others follow. Short, certain sentences, a little humour, and never a number or a claim we cannot prove.

## Type

Archivo for English and Alexandria for Arabic, both free to use. Headings are Archivo 750 at 112% width with tight spacing, or Alexandria 700 with no added spacing. Never letter-space Arabic: it breaks the joins.

## The character

One person leads everything: the founder, exactly as drawn in the original portrait. Each drawing does one job and keeps it everywhere.

| Drawing | Meaning | Where |
| --- | --- | --- |
| Original portrait | The studio itself | Home opening, share images |
| `understand` | Listens and takes notes | First stage |
| `plan` | Draws the plan on a board | Second stage |
| `build` | Codes at night | Third stage |
| `check` | Looks through a magnifying glass | Fourth stage |
| `handover` | Hands over the box | Fifth stage |
| `websites`, `automation`, `ai`, `systems` | One per service | Services page |
| `hello` | Welcomes | Start page, last screen of the home page |
| `stand` | Introduces himself | About page, business card |
| `walk`, `coffee` | Between tasks | Calls to action, studio |
| `lost` | Cannot find the way | Page not found |

What never changes: the face, the short fade haircut, moustache and chin beard, the black hoodie with yellow edge light, black outlines and print grain. No other people, no robots, no mascots, no photographs beside him.

**Adding a drawing.** Describe it in `src/character.json`, run `python src/character.py name`, hold the result beside `character/reference.png` and reject it if the face or hands are wrong. Then list it in `src/cast.json` and run `python src/cast.py`. The drawing is made on your own computer; the portrait is not uploaded.

## The day

The yellow disc behind his head in the portrait is the sun. On the home page it rises in Understand, stands high in Plan, becomes the moon in Build, returns low in Check and is full at Hand over. Shadows turn with it. The bulb, code window, rocket, scribble and triangles from the portrait are his tools: they appear beside him, smaller than him.

## Motion

One drawing moves; the words stay still. Objects have thickness and a soft shadow, as if cut from card. Visitors who ask their device for less motion get the same page with still pictures. Sound is off until someone turns it on.

## Voice

Say what a thing does in plain words. Name the real stage of a project. Never publish a number we cannot prove. Write the Arabic as Arabic, not as a translation: read it alone and check that it stands by itself.

| Write | Avoid |
| --- | --- |
| Monthly client reports that build themselves | Cutting-edge reporting solutions |
| Design preview, bookings are simulated | Launched successfully |
| Write your brief | Submit |
