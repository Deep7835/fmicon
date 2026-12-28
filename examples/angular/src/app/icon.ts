import { Component, computed, inject, input } from '@angular/core'
import { DomSanitizer } from '@angular/platform-browser'
import { toSvg, type IconData, type IconVariant } from 'fmicon'

@Component({
  selector: 'app-icon',
  template: '',
  styles: ':host { display: inline-flex; }',
  host: { '[innerHTML]': 'svg()' },
})
export class Icon {
  private readonly sanitizer = inject(DomSanitizer)

  readonly icon = input.required<IconData>()
  readonly variant = input<IconVariant>('linear')
  readonly size = input(24)
  readonly color = input<string>()
  readonly strokeWidth = input<number>()
  // Accessible name. Not called `title`, because that would also set the HTML title attribute.
  readonly label = input<string>()

  // Angular strips SVG from [innerHTML] unless it is marked as trusted. This is safe here:
  // the artwork comes from the fmicon package and toSvg() escapes the other values.
  protected readonly svg = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(
      toSvg(this.icon(), {
        variant: this.variant(),
        size: this.size(),
        color: this.color(),
        strokeWidth: this.strokeWidth(),
        title: this.label(),
      }),
    ),
  )
}
