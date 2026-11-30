import { ChannelDto } from './../client/dto/channel-dto';
import { Component, inject, signal } from '@angular/core';
import { RadioService } from '../service/radio-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-searchbar',
  styleUrl: './searchbar.css',
  templateUrl: './searchbar.html',
})
export class Searchbar {

  private _radioService = inject(RadioService)

   channels: ChannelDto[] = [];

   searchReq = signal("");


   onSearchChannels()
   {
      this._radioService.getFilteredChannels(this.searchReq()).subscribe(
        (data) => {
          this.channels = data;
        }
      );
   }


   onSearchPrograms(){

   }


}
