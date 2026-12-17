import { NgClass } from '@angular/common';
import { Component, input, model } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../../../../shared/interfaces/article.interface';

@Component({
    selector: 'app-standard-grid',
    imports: [RouterLink, NgClass],
    template: `
    <div class="w-full relative h-full grid md:grid-cols-3 xsm:grid-cols-2 grid-cols-1 gap-[1rem] justify-items-stretch">

  @for (item of articles(); track $index) {
    <a [routerLink]="['/article', urlFormat(item.articleID!, item.heading)]"
       (mouseenter)="cellHover.set($index.toString())"
       (mouseleave)="cellHover.set('')"
       class="w-full aspect-square relative flex flex-col min-w-0 overflow-hidden">

      <div class="w-full sm:h-1/2 xsm:h-1/3 h-3/5 overflow-hidden">
        <img [src]="item.frontImage"
             [alt]="item.frontImageAlt"
             class="w-full h-full object-cover transition-transform"
             [ngClass]="cellHover() == $index.toString() ? 'scale-105' : ''">
      </div>

      <div class="w-full min-w-0 sm:h-1/2 xsm:h-2/3 h-2/5 p-2 z-10"
           [ngClass]="cellHover() == $index.toString() ? 'bg-brandGrey' : 'bg-white'">
        <span class="text-[1rem] font-medium break-words">{{ item.heading }}</span>
      </div>

    </a>
  }
</div>

  `,
    styles: ''
})
export class StandardGridComponent {
  articles = input.required<Article[]>();

  cellHover = model<string>()

  cellHoverCheck(index:number) {

      if(!this.cellHover()) this.cellHover.set(index.toString())
        else this.cellHover.set('')
    
  }


  urlFormat(id: string, title: string) {
    const formatTitle = title
      .split(' ')
      .join('-')
      .replace(/[^A-Za-z0-9-._~:/?#\[\]@!$&'()*+]+/g, '')
      .toLowerCase(); //valid url characters
    return `${id}-${formatTitle}`;
  }


}

