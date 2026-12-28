# fmicon in PHP and Laravel

There is no PHP package, and you don't need one. The [`fmicon-svg`](https://www.npmjs.com/package/fmicon-svg) package has every icon as a plain SVG file, which you can link from a CDN or keep in your project.

| | [From the CDN](#from-the-cdn) | [Local files](#local-files) |
|---|---|---|
| Setup | None | Copy the icons you use |
| Colour | Fixed: the icon is black | Follows the text colour, so you can style it with CSS |
| Requests | One per icon, then cached by the browser | None: the icon is part of the page |
| Depends on | jsDelivr being reachable | Nothing outside your project |
| Good for | Prototypes, and the `glass` and `color` styles, which have their own colours | Most sites |

## From the CDN

Link the file with an `<img>` tag. This works in Blade and in any PHP template:

```blade
<img src="https://cdn.jsdelivr.net/npm/fmicon-svg@1.4.1/icons/linear/home.svg" width="24" height="24" alt="Home">
```

- The address is `icons/<style>/<name>.svg`. Find both on the icon's page: `fmicon.dev/icons/bold/arrow-circle-right` is `icons/bold/arrow-circle-right.svg`.
- Keep the version (`@1.4.1`) in the address. Browsers can then cache the file for a year, and a new release can't change your icons.
- Use `alt=""` when text next to the icon already names it.
- An image can't see your page's CSS, so `currentColor` turns black and `color` or `class="text-red-600"` has no effect. To colour an icon, use a local file.

## Local files

### 1. Copy the icons

Install the files as a development dependency, then copy the icons you use into your project:

```bash
npm install --save-dev fmicon-svg

mkdir -p resources/icons/linear resources/icons/bold
cp node_modules/fmicon-svg/icons/linear/home.svg resources/icons/linear/
cp node_modules/fmicon-svg/icons/bold/home.svg resources/icons/bold/
```

Commit `resources/icons`, so your server doesn't need `node_modules`.

### 2. Add a Blade component

Create `resources/views/components/icon.blade.php`. It needs Laravel 9 or newer:

```blade
@props(['name', 'variant' => 'linear', 'size' => 24, 'label' => null])

<svg
    xmlns="http://www.w3.org/2000/svg"
    width="{{ $size }}"
    height="{{ $size }}"
    viewBox="0 0 24 24"
    fill="none"
    @if ($label) role="img" aria-label="{{ $label }}" @else aria-hidden="true" @endif
    {{ $attributes }}
>
    {!! str(file_get_contents(resource_path("icons/{$variant}/{$name}.svg")))->between('>', '</svg>') !!}
</svg>
```

It writes its own `<svg>` tag and puts the drawing from the file inside it, so the size, classes and label are yours to set.

> [!IMPORTANT]
> `{!! !!}` prints the file without escaping it. That is safe for icon files you copied yourself. Never fill `name` or `variant` from a request or other user input.

### 3. Use it

```blade
<x-icon name="home" />

<x-icon name="home" variant="bold" :size="32" class="text-red-600" />

<x-icon name="home" style="color: #1265ec" />

<x-icon name="home" label="Home" />
```

- With no colour set, the icon takes the text colour around it.
- Classes and other attributes go on the `<svg>` tag. CSS sizes like Tailwind's `size-6` win over `:size`.
- Without `label`, screen readers skip the icon. Add one when the icon is the only thing that says something. For an icon-only button, put `aria-label` on the button instead. See [Accessible icons](accessibility.md).
- `glass`, `glass-light` and `color` icons have their own colours, so the text colour doesn't change them.
- A wrong name, or an icon you haven't copied, stops the page with a "Failed to open stream" error. The message has the missing path.

If you use Blade Icons, its own component is also called `<x-icon>`. Name this file something else, like `fm-icon.blade.php`, and write `<x-fm-icon name="home" />`.

### Without Laravel

Print the file where you want the icon:

```php
<span style="color: #1265ec" aria-hidden="true">
    <?= file_get_contents(__DIR__ . '/icons/linear/home.svg') ?>
</span>
```

The `<span>` sets the colour and hides the icon from screen readers. When the icon carries meaning, use `role="img" aria-label="Home"` in place of `aria-hidden="true"`.

## Caching

- **CDN:** jsDelivr lets browsers keep a pinned version for a year. Without a version, it is a week.
- **Local files:** Laravel caches the compiled view, but the component still reads the icon file each time it renders. These reads are small and local, so most sites don't need more. `Cache::remember()` only helps with a cache kept in memory, like Redis. With the `database` or `file` driver, it swaps one read for another.

## Keep the icons up to date

Your copies stay as they are until you replace them. To refresh every icon you have copied:

```bash
npm install --save-dev fmicon-svg@latest

cd resources/icons
find . -name "*.svg" -exec cp ../../node_modules/fmicon-svg/icons/{} {} \;
```

Look at the changes with `git diff` before you commit them. If you use the CDN, change the version in the address instead.
