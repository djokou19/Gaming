import { Input } from "@angular/core";
import { MonsterType, MonsterTypeProperties } from "../utils/monster.utils";

export class Monster {

   id: number = -1;
   name: string = "Monster";
	type: MonsterType = MonsterType.ELECTRIC;
 	image: string = "Img/img1.jpg";
 	hp: number = 60;
 	figureCaption: string = "N°001 Monster";

 	attackName: string = "Standard Attack";
	attackStrength: number = 10;
	attackDescription: string = "This is an attack description..."
   
   copy(): Monster{

      return Object.assign(new Monster(), this);

   }
   
   // public modif(name1:string, hp1:number, figure1:string, attackName1:string, attackStrength1: number): void{

   //    this.name = name1;
   //    this.attackName = attackName1;
   //    this.attackStrength = attackStrength1;
   //    this.figureCaption = figure1;
   //    this.hp = hp1;
   // }
}