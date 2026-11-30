import { Component, input, computed, signal } from '@angular/core';
import { ChannelDto } from '../../client/dto/channel-dto';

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

}
