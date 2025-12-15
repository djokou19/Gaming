import { Component, computed, effect, input, Input, InputSignal, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';
import { Monster } from '../../models/model';
import { MonsterTypeProperties } from '../../utils/monster.utils';

@Component({
  selector: 'app-playing-cards',
  imports: [],
  templateUrl: './playing-cards.component.html',
  styleUrl: './playing-cards.component.css'
})
export class PlayingCardsComponent {  //implements OnInit, OnChanges

  monster = input<Monster>(new Monster());
  //monster: InputSignal<Monster> = input(new Monster());
  @Input() monsterTypeIcon!: string;;
  @Input() backgroundColor!: string;

  MonsterTypeIcon = computed(()=>{
    return MonsterTypeProperties[this.monster().type].imageUrl;
  })

  BackgroundColor = computed(()=>{
    return MonsterTypeProperties[this.monster().type].color;
  })


  constructor(){
    effect(()=>{
      this.monsterTypeIcon = this.MonsterTypeIcon();
      this.backgroundColor = "background-color: " + this.BackgroundColor();
    })
  }

  // ngOnInit(): void {
  //   this.monsterTypeIcon = MonsterTypeProperties[this.monster().type].imageUrl;
  //   this.backgroundColor = "background-color: " + MonsterTypeProperties[this.monster().type].color;
  // }

  // ngOnChanges(changes: SimpleChanges): void {
    
  //   if (changes['monster']) {
  //     if (changes['monster'].previousValue?.type != changes['monster'].currentValue.type) {
  //       this.monsterTypeIcon = MonsterTypeProperties[this.monster().type].imageUrl;
  //       this.backgroundColor = "background-color: " + MonsterTypeProperties[this.monster().type].color;
  //     }
  //   }

  // }


	//backgroundColor: string = "";

  //monsterTypeIcon = MonsterTypeProperties[this.monster.type].imageUrl;

  // constructor() {
  //   //this.monsterTypeIcon = MonsterTypeProperties[this.monster.type].imageUrl;
  //   //this.backgroundColor = MonsterTypeProperties[this.monster.type].color;
  // }
}
