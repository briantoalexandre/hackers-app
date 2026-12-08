import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { IpLookupResponse, IpLookupError } from '../models/ip-lookup-response';
import { NewHacker } from '../models/hacker';
@Injectable({
  providedIn: 'root'
})

export class IpLookup {
  // (1) Injection
  private readonly http = inject(HttpClient);
  lookup(ip: string): Observable<NewHacker> {
    const url = `${environment.ipStack.url}/${encodeURIComponent(ip)}`;
    // (2) Paramètres HTTP
    const params = new HttpParams()
      .set('access_key', environment.ipStack.accessKey);
    // (3) Requête typée
    return this.http.get<IpLookupResponse | IpLookupError>(
      url, { params }
    ).pipe(
      map(response => {
        // (4) Type Narrowing
        if ('error' in response) {
          throw new Error(response.error.info);
        }
        // (5) Data Mapping
        return {
          ip: response.ip,
          countryName: response.country_name ?? '',
          regionName: response.region_name ?? '',
          city: response.city ?? ''
        };
      })
    );
  }
}