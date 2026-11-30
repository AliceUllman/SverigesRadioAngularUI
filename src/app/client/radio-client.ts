import { ResponseType } from './../../../node_modules/undici/types/fetch.d';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ResponseDto } from './dto/response-dto';
import { ProgramResponseDto } from './dto/program-response-dto';


@Injectable({
  providedIn: 'root',
})
export class RadioClient {

  private _client = inject(HttpClient)

  getAllChannels(){
    return this._client.get<ResponseDto>("https://api.sr.se/api/v2/channels/?format=json"
    );
  }

  getAllPrograms(){
    return this._client.get<ProgramResponseDto>("https://api.sr.se/api/v2/programs?format=json");
  }


}
