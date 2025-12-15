import { Injectable, input, model, signal } from '@angular/core';
import { Monster } from '../../models/model';
import { MonsterType } from '../../utils/monster.utils';

@Injectable({
  providedIn: 'root'
})
export class MonsterService {

  	monsters : Monster[] = [];
	currentId: number = 1;

	constructor() {

		this.load();
	}

	private load() {

		const monstersData = localStorage.getItem('monsters');

		if (monstersData && monstersData !== "undefined" ) {
			this.monsters = JSON.parse(monstersData).map((monsterJson: any) => Object.assign(new Monster(), monsterJson));
			this.currentId = Math.max(...this.monsters.map(monster => monster.id)) + 1;
		} else {
			this.Init();
			this.save();
		}
	}

	private save() {
		localStorage.setItem('monsters', JSON.stringify(this.monsters));
	}

	private Init(){

		const monster1 = new Monster();
		monster1.name = "Pik";
		monster1.hp = 40;
		monster1.figureCaption = "N°002 Pik";
        monster1.type = MonsterType.PLANT;
        monster1.image = "Img/img1.jpg";
		this.monsters.push(monster1);
		this.currentId++;

		const monster2 = new Monster();
		monster2.name = "Car";
		monster2.hp = 60;
		monster2.figureCaption = "N°003 Car";
    	monster2.type = MonsterType.WATER;
    	monster2.image = "Img/img4.jpg";
		this.monsters.push(monster2);
		this.currentId++;

    	const monster3 = new Monster();
 		monster3.name = "Bulb";
 		monster3.image = "Img/img2.jpg";
 		monster3.type = MonsterType.ELECTRIC;
 		monster3.hp = 60;
 		monster3.figureCaption = "N°004 Bulb";
 		this.monsters.push(monster3);
		this.currentId++;

 		const monster4 = new Monster();
 		monster4.name = "Bala";
 		monster4.image = "Img/img3.jpg";
 		monster4.type = MonsterType.FIRE;
 		monster4.hp = 60;
 		monster4.figureCaption = "N°004 Sala";
 		this.monsters.push(monster4);
		this.currentId++;
	}

	getAll() {
		return this.monsters.map(monster => monster.copy());
	}

	get(id: number): Monster | undefined {
		const monster = this.monsters.find(monster => monster.id === id)
		return monster ? monster.copy() : undefined;
	}

	add(monster: Monster): Monster {
		const monsterCopy = monster.copy()

		monsterCopy.id = this.currentId;
		this.monsters.push(monsterCopy.copy());
		this.save();

		this.currentId++;

		return monsterCopy;
	}

	update(monster: Monster): Monster {
		const monsterCopy = monster.copy();

		const monsterIndex = this.monsters.findIndex(monster => monster.id === monsterCopy.id);
		if (monsterIndex !== -1) {
			this.monsters[monsterIndex] = monsterCopy.copy();

			this.save();
		}

		return monsterCopy;
	}

	delete(id: number) {
		const monsterIndex = this.monsters.findIndex(monster => monster.id === id);

		if (monsterIndex !== -1) {
			this.monsters.splice(monsterIndex, 1);
			this.save();
		}

		
	}

}
