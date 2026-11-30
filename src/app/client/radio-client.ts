import { ResponseType } from './../../../node_modules/undici/types/fetch.d';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ResponseDto } from './dto/response-dto';
import { ProgramResponseDto } from './dto/program-response-dto';
import { ProgramDto } from './dto/program-dto';
import { ChannelDto } from './dto/channel-dto';
import { SingleProgramDto } from './dto/single-program-dto';
import { SingelChannelDto } from './dto/singel-channel-dto';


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

  getProgramById(id: number) {
  return this._client.get<SingleProgramDto>(
    `https://api.sr.se/api/v2/programs/${id}?format=json`
  );
}

getChannelById(id: number) {
  return this._client.get<SingelChannelDto>(
    `https://api.sr.se/api/v2/channels/${id}?format=json`
  );
}



}
