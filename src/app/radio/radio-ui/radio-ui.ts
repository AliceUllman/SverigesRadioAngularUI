import { ChannelDto } from './../../client/dto/channel-dto';
import { Component, inject, signal } from '@angular/core';
import { RadioService } from '../../service/radio-service';
import { RadioChannel } from '../radio-channel/radio-channel';
import { Searchbar } from '../../searchbar/searchbar';
import { Header } from '../header/header';

@Component({
  imports: [RadioChannel, Searchbar, Header],
  selector: 'app-radio-ui',
  styleUrl: './radio-ui.css',
  templateUrl: './radio-ui.html',
})
export class RadioUi {

  private _service= inject(RadioService)


  channels = signal<ChannelDto[]>([]);

  ngOnInit(){
    this.loadChannels()
  }

  loadChannels()
  {
    this._service.getChannels().subscribe({
      next: (response) => {
        console.log(response.channels);
        this.channels.set(response.channels);
      },
      error: (error) => {
        console.log(error);
      }
    })
  }
}
