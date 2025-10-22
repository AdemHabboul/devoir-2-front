import { Component, OnInit } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../services/vetement.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vetements',
  imports: [CommonModule],
  templateUrl: './vetements.component.html',
  styleUrl: './vetements.component.css'
})
export class VetementsComponent implements OnInit {

     vetements! : Vetement[]; //un tableau de Vetement
     
     constructor(private vetementService: VetementService ) {
      
      }
   

      ngOnInit(): void {

        this.chargerVetements();
      }
    
      chargerVetements(){
        this.vetementService.listeVetement().subscribe(vets => {
          console.log(vets);
          this.vetements = vets;
          });
      }
   

 
  

}
