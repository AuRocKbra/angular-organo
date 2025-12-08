import {CommonModule} from '@angular/common';
import {Component, OnInit, output, input, OnChanges, SimpleChanges} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';

import {GeneroLiterario, Livro} from '../livro/livro';
import {CampoTextoComponent} from '../campo-texto/campo-texto.component';
import {ListaSuspensaComponent} from '../lista-suspensa/lista-suspensa.component';
import {BotaoComponent} from '../botao/botao.component';
import {DivisorComponent} from '../divisor/divisor.component';
import {TituloComponent} from '../titulo/titulo.component';
import {SubtituloComponent} from '../subtitulo/subtitulo.component';
import {LivrosService} from '../../services/livros.service';

@Component({
  selector: 'app-formulario',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    CampoTextoComponent,
    CommonModule,
    ListaSuspensaComponent,
    BotaoComponent,
    DivisorComponent,
    TituloComponent,
    SubtituloComponent
  ],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent implements OnInit,OnChanges {
  livroFormulario!: FormGroup;
  generos: GeneroLiterario[] = [];
  novoLivro = output<Livro>();
  livro = input<Livro|null>(null);

  constructor(
    private formBuilder: FormBuilder,
    private livroService: LivrosService
  ) { }

  ngOnInit() {
    this.inicializarlivroFormulario();
    this.generos = this.livroService.generos;
  }

  ngOnChanges(changes: SimpleChanges) {
    if(changes['livro'] && this.livro()){
      this.livroFormulario.patchValue({
        ...this.livro(),
        genero: this.livro()?.genero?.id || ""
      })
    }
  }

  inicializarlivroFormulario() {
    this.livroFormulario = this.formBuilder.group({
      id: [''],
      titulo: [''],
      autoria: [''],
      favorito: [false],
      genero: [''],
      imagem: ['']
    })
  };

  emitirLivroAtualizado(){
    const livro:Livro ={
      ...this.livroFormulario.value,
      genero: this.generos.find(g => g.id === this.livroFormulario.value.genero)
    }
    this.novoLivro.emit(livro);
  }
}
