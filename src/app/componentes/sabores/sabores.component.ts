import { Component } from '@angular/core';
import { ISabor } from '../../models/sabor';
import { SorveteService } from '../../services/sorvete.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-sabores',
  imports: [NgFor, NgIf],
  templateUrl: './sabores.component.html',
  styleUrl: './sabores.component.css'
})
export class SaboresComponent {

  public sabores: ISabor[] = []

  constructor(private sorvete: SorveteService){}

  ngOnInit():void{
    this.buscarSabores();
  }

  buscarSabores():void{
    this.sorvete.getSabores().subscribe(
      (dadosRecebidos) => {
        console.log(dadosRecebidos)
        this.sabores = dadosRecebidos;
      },
      (erro) => {
        console.error("errou *com voz do Faustão*")
      }
    )
  }

}
