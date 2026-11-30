import { ChannelDto } from './../client/dto/channel-dto';
import { Component, inject, signal } from '@angular/core';
import { RadioService } from '../service/radio-service';
import { FormsModule } from '@angular/forms';
import { ProgramDto } from '../client/dto/program-dto';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-searchbar',
  styleUrl: './searchbar.css',
  templateUrl: './searchbar.html',
})
export class Searchbar {
  private _radioService = inject(RadioService);

  channels: ChannelDto[] = [];

  programs: ProgramDto[] = [];

  searchReq = signal('');

  isProgram = signal(false);

  private router = inject(Router)

  onSearchChannels() {
    this._radioService.getFilteredChannels(this.searchReq()).subscribe((data) => {
      this.channels = data;
    });
  }

  onSearchPrograms() {
    this._radioService.getFilteredPrograms(this.searchReq()).subscribe((data) => {
      this.programs= data;
    });
  }

  seeProgramInformation(id:number)
  {
    this.router.navigate(["/information", id], {
      queryParams: {isProgram: true}
    });
  }

  seeChannelInformation(id:number)
  {
    this.router.navigate(["/information", id], {
      queryParams: {isProgram: false}
    });
  }
}
