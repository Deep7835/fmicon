# fmicon – Angular Example

A small Angular app demonstrating `fmicon`. There is no Angular package, so a short [`Icon` component](src/app/icon.ts) renders the icons with the `toSvg()` helper.

## Getting started

You need a [Node.js](https://nodejs.org) version that Angular 22 supports: 22.22.3 or newer in the 22 line, 24.15 or newer in the 24 line, or 26 and later. From the root of the repository, run:

```sh
cd examples/angular
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## What it demonstrates

- Rendering icons as inline SVG in an Angular component
- Changing icon variants, sizes and colours
- Adjusting stroke widths for line icons
- Switching an icon's style and colour when a button is clicked
- Adding accessible icon labels

## Using an icon

Copy [`src/app/icon.ts`](src/app/icon.ts) into your own app, then import it with the icons you need:

```ts
import { Component } from '@angular/core'
import { lock } from 'fmicon'

import { Icon } from './icon'

@Component({
  selector: 'app-example',
  imports: [Icon],
  template: '<app-icon [icon]="lock" variant="bold" [size]="32" color="#2563eb" label="Lock" />',
})
export class Example {
  protected readonly lock = lock
}
```

Leave out `label` when text next to the icon already names it. The icon is then hidden from screen readers.

## Build

```sh
npm run build
```

[Angular documentation](https://fmicon.dev/docs/angular) · [Browse icons](https://fmicon.dev/icons)
