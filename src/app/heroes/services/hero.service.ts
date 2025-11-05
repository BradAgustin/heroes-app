
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { Hero } from '../interfaces/hero.interface';
import { environments } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class HeroesService {
  private baseUrl: string = environments.baseUrl; // Se importa del archivo environments la constante de la baseUrl para la peticion y se declara en una variable privada

  constructor(private http: HttpClient) {}

  getHeroes(): Observable<Hero[]> {

    return this.http.get<Hero[]>(`${this.baseUrl}/heroes`); // Aqui se hace la peticion para obtener los Heroes
  }

  getHeroById(id: string): Observable<Hero | undefined> {
    return this.http
      .get<Hero>(`${this.baseUrl}/heroes/${id}`) 
      .pipe(
        catchError((error) => of(undefined)) 
    );
  }

  getSuggestions(term: string): Observable<Hero[]> {
    return this.http.get<Hero[]>(`${this.baseUrl}/heroes?q=${term}&_limit=5`); // Aqui se hace la peticion para hacer la busqueda
  }

  addHero(hero: Hero): Observable<Hero> {
    return this.http.post<Hero>(`${this.baseUrl}/heroes`, hero); // Se le pasa el hero recibido como un objeto (?)
  }

  updateHero(hero: Hero): Observable<Hero> {
    return this.http.patch<Hero>(`${this.baseUrl}/heroes/${hero.id}`, hero); // Se le pasa el hero recibido como un objeto (?) ademas se busca el id para ???
  }

  deleteHeroById( id: string ): Observable<boolean> {
    return this.http.delete(`${this.baseUrl}/heroes/${ id }`) // Se le pasa el id para encontrar el heroe a eliminar
      .pipe(
        map( resp => true ),
        catchError( err => of(false) ),
      )
  }
}
