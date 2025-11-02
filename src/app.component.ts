
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ImageGeneratorComponent } from './components/image-generator/image-generator.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ImageGeneratorComponent]
})
export class AppComponent {}
