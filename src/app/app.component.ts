import { Component, computed, inject} from '@angular/core';
import { MonsterListComponent } from "./pages/monster-list/monster-list.component";
import { Router, RouterOutlet } from '@angular/router';
import { LoginService } from './services/login.service';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';


@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [RouterOutlet, MatButtonModule, MatIconModule, MatToolbarModule],
})

export class AppComponent {

  service = inject(LoginService);
  router = inject(Router);

  navigateHome() {
		this.router.navigate(['/home']);
	}

  logout(){
    this.service.logout();
    this.router.navigate(['/login']);
    
  }

  hide = computed(()=>{
    return this.service.user() ? false : true;
  })
	
}
  // monsters = signal<Monster[]>([]);;
	// selectedMonsterIndex = signal(0);

  // search = model("");

  // monsterService = inject(MonsterService);

  

  // selectedMonster = computed(()=>{
  //   return this.monsters()[this.selectedMonsterIndex()];
  // })

  // filtreMonstre = computed(()=>{

  //   return this.monsters().filter(monster => monster.name.includes(this.search()));

  // })


  // //monster1: InputSignal<Monster> = input(new Monster());
  // //monster2: InputSignal<Monster> = input(new Monster());
  
  // count: number = 0;
  // chaine: string = "";

  // constructor() {

  //   effect(() => {
  //     console.log(this.selectedMonster());
  //   })

  //   this.monsters.set(this.monsterService.getAll());

  //   //this.addGenericMonster();
		
	// }

  // addGenericMonster():void{

  //   const monsterA = new Monster();
 	// 	monsterA.name = "Dragon";
 	// 	monsterA.image = "Img/img2.jpg";
 	// 	monsterA.type = MonsterType.ORANGE;
 	// 	monsterA.hp = 48;
 	// 	monsterA.figureCaption = "N°P005 Drg";
 	// 	//this.monsters.push(monsterA);

  //   this.monsterService.add(monsterA);
  //   this.monsters.set(this.monsterService.getAll());
  // }

  // deleteMonster():void{

  //   const monsterA = new Monster();
 	// 	monsterA.name = "Dragon";
 	// 	monsterA.image = "Img/img2.jpg";
 	// 	monsterA.type = MonsterType.ORANGE;
 	// 	monsterA.hp = 48;
 	// 	monsterA.figureCaption = "N°P005 Drg";
 	// 	//this.monsters.push(monsterA);

  //   this.monsterService.delete(-1);
  //   this.monsters.set(this.monsterService.getAll());
  // }

	// toggleMonster() {
	// 	this.selectedMonsterIndex.set((this.selectedMonsterIndex() + 1) % this.monsters.length);
	// }

  // IncreaseOutput(): void{
      
  //   this.count++;
  // }

  // SearchText(ctn: string): void{

  //   this.chaine = ctn;
 
  // constructor(){

  //   this.monster1().modif("My Monster4", 23, "N00R", "Joueur", 45);
  //   this.monster2().modif("My Monster5", 28, "J77E", "Caroline", 34);

  // };

