import { Component, input, computed, signal, inject } from '@angular/core';
import { ChannelDto } from '../../client/dto/channel-dto';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-radio-channel',
  styleUrl: './radio-channel.css',
  templateUrl: './radio-channel.html',
})
export class RadioChannel {

  channel = input.required<ChannelDto>();

  mp3 = computed(() => {
    return `https://www.sverigesradio.se/topsy/direkt/srapi/${this.channel().id}.mp3`;
  })

  scheduleLink = computed(() => {
    return `https://api.sr.se/v2/scheduledepisodes?channelid=${this.channel().id}`;
  })

  onClick(){
    console.log(this.channel())
  }

  private router = inject(Router)

  seeChannelInformation(id:number)
  {
    this.router.navigate(["/information", id], {
      queryParams: {isProgram: false}
    });
  }
}
