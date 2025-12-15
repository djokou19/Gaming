import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MonsterType } from '../../utils/monster.utils';
import { PlayingCardsComponent } from "../../components/playing-cards/playing-cards.component";
import { Monster } from '../../models/model';
import { MonsterService } from '../../services/monster/monster.service';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog } from '@angular/material/dialog';
import { DeleteMonsterConfirmationDialogComponent } from '../../components/delete-monster-confirmation-dialog/delete-monster-confirmation-dialog.component';

@Component({
  selector: 'app-monster',
  imports: [ReactiveFormsModule, PlayingCardsComponent, MatButtonModule, MatInputModule, MatSelectModule],
  templateUrl: './monster.component.html',
  styleUrl: './monster.component.css'
})

export class MonsterComponent {

	private route = inject(ActivatedRoute);
	private router = inject(Router);
	private fbuilder  = inject(FormBuilder);
	private service = inject(MonsterService);
	private readonly dialog = inject(MatDialog);
	
	private routeSubscription: Subscription | null = null;
	private formValuesSubscription: Subscription | null = null;
	monsterId = signal<number | undefined>(undefined);
	monster = signal<Monster>(new Monster());

	
	
	formGroup = this.fbuilder.group({
		name: ['', [Validators.required]],
		image: ['', [Validators.required]],
		type: [MonsterType.ELECTRIC, [Validators.required]],
		hp: [0, [Validators.required, Validators.min(1), Validators.max(200)]],
		figureCaption: ['', [Validators.required]],
		attackName: ['', [Validators.required]],
		attackStrength: [0, [Validators.required, Validators.min(1), Validators.max(200)]],
		attackDescription: ['', [Validators.required]]
	});

	monsterTypes = Object.values(MonsterType);
 	
	ngOnInit(): void {

		this.routeSubscription = this.route.params.subscribe(params => {
			this.monsterId.set(params['id'] ? parseInt(params['id']) : undefined);
		});

		this.formValuesSubscription = this.formGroup.valueChanges.subscribe(forms => {
			this.monster.set(Object.assign(new Monster(), forms));
		});

	}

	ngOnDestroy(): void {
		this.routeSubscription?.unsubscribe();
	}

	submit(event: Event) {

		this.service.add(Object.assign(new Monster(), this.formGroup.value));
		this.router.navigate(["/home"]);
		
	}

	isFieldValid(fieldName: string) {
		const formControl = this.formGroup.get(fieldName);
	   return formControl?.invalid && ( formControl?.dirty || formControl?.touched );
	}

	onFileChange(event: any) {
		const reader = new FileReader();
		if(event.target.files && event.target.files.length) {
			const [file] = event.target.files;
			reader.readAsDataURL(file); reader.onload = () => {
				this.formGroup.patchValue({
					image: reader.result as string
				});
			};
		}
	}

	// next(): void{

	// 	let nextId = this.monsterId() || 0;
	// 		nextId++;
	// 		this.router.navigate(['monster/' + nextId]);

	// }

	deleteMonster(): void{
		
		const dialogRef = this.dialog.open(DeleteMonsterConfirmationDialogComponent);
		dialogRef.afterClosed().subscribe(confirmation => {
			if (confirmation) {
				this.service.delete(this.monsterId() as number);
				this.navigateBack();
			}
		})
	}

	navigateBack() {
		this.router.navigate(['/home']);
	}
	

}
