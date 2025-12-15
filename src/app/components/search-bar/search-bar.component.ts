import { Component, EventEmitter, input, Input, model, output, Output} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css'
})
export class SearchBarComponent {

  searchButtonClicked = output({alias:"submit"});
  sea = input("poe");
  search = model("initial");
  // searchChange = output<string>();
  

  compter(){
    this.searchButtonClicked.emit();
  }
  
}
