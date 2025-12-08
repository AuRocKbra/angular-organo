import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {GeneroLiterario, Livro} from '../componentes/livro/livro';
import {map, Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LivrosService {

  private API_LIVROS = "http://localhost:3000/livros";

  constructor(private httpClient: HttpClient) { }

  generos: GeneroLiterario[] = [
    { id: 'romance', value: 'Romance' },
    { id: 'misterio', value: 'Mistério' },
    { id: 'fantasia', value: 'Fantasia' },
    { id: 'ficcao-cientifica', value: 'Ficção Científica' },
    { id: 'tecnicos', value: 'Técnicos' }
  ];

  obterLivros():Observable<Livro[]> {
    return this.httpClient.get<Livro[]>(this.API_LIVROS);
  }

  organizarLivrosPorGenero(): Observable<Map<string,Livro[]>>{
    return this.obterLivros().pipe(
      map((livros:Livro[]) =>{
        const livrosPorGenero = new Map<string,Livro[]>();
        livros.forEach((livro: Livro)=>{
          const generoId = typeof livro.genero === 'string' ? livro.genero : livro.genero?.id;
          if(generoId){
            if(!livrosPorGenero.has(generoId)){
              livrosPorGenero.set(generoId,[]);
            }
            livrosPorGenero.get(generoId)?.push(livro);
          }
        })
        return livrosPorGenero;
      })
    )
  }

  adicionarNovoLivro(novoLivro:Livro): Observable<Livro>{
    return this.httpClient.post<Livro>(this.API_LIVROS, novoLivro);
  }

  atualizarFavorito(livro:Livro): Observable<Livro>{
    return this.httpClient.patch<Livro>(`${this.API_LIVROS}/${livro.id}`,{favorito: livro.favorito});
  }

  obterLivroPorId(id: string):Observable<Livro> {
    return this.httpClient.get<Livro>(`${this.API_LIVROS}/${id}`);
  }
}
