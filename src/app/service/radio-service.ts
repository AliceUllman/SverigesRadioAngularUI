import { ChannelDto } from './../client/dto/channel-dto';
import { inject, Injectable } from '@angular/core';
import { RadioClient } from '../client/radio-client';
import { ResponseDto } from '../client/dto/response-dto';
import { filter, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RadioService {

  private _radioClient = inject(RadioClient);


  getChannels(){
    return this._radioClient.getAllChannels();
  }

  getFilteredChannels(searchReq : string)
  {
      return this._radioClient.getAllChannels().pipe(
        map(response => response.channels.filter(channel => channel.name.toLowerCase().includes(searchReq.toLowerCase())))
      );
  }

  getFilteredPrograms(searchReq : string)
  {
    return this._radioClient.getAllPrograms().pipe(
      map(response => response.programs.filter(program => program.name.toLowerCase().includes(searchReq.toLowerCase())))
    );
  }

  getProgramById(id: number){
    return this._radioClient.getProgramById(id);
  }

  getChannelById(id: number){

    return this._radioClient.getChannelById(id);
  }

}
