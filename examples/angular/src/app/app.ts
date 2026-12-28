import { Component, signal } from '@angular/core'
import { heart, home, lock, searchNormal, type IconVariant } from 'fmicon'

import { Icon } from './icon'

@Component({
  selector: 'app-root',
  imports: [Icon],
  templateUrl: './app.html',
})
export class App {
  protected readonly heart = heart
  protected readonly home = home
  protected readonly lock = lock
  protected readonly searchNormal = searchNormal

  protected readonly variants: IconVariant[] = ['linear', 'outline', 'bold', 'twotone', 'broken', 'duotone']
  protected readonly sizes = [16, 24, 32, 48]
  protected readonly colours = ['#2563eb', '#15803d', '#dc2626', '#9333ea']
  protected readonly widths = [1, 1.5, 2, 3]

  protected readonly favourite = signal(false)
}
