import {Component, OnInit} from '@angular/core';
import {FormularioComponent} from '../../componentes/formulario/formulario.component';
import {Livro} from '../../componentes/livro/livro';
import {LivrosService} from '../../services/livros.service';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-editar-livro',
  imports: [
    FormularioComponent
  ],
  templateUrl: './editar-livro.component.html',
  styleUrl: './editar-livro.component.css'
})
export class EditarLivroComponent implements OnInit{
    livro!: Livro;

    constructor(
      private readonly livroService:LivrosService,
      private readonly activatedRoute:ActivatedRoute) { }

    ngOnInit(){
      const id : string|null = this.activatedRoute.snapshot.paramMap.get('id');
      if(id){
        this.livroService.obterLivroPorId(id).subscribe(livro => this.livro = livro);
      }
    }
}
