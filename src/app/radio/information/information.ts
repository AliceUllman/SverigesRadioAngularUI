import { ProgramDto } from './../../client/dto/program-dto';
import { ResponseDto } from './../../client/dto/response-dto';
import { Component, inject, input, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RadioService } from '../../service/radio-service';
import { ChannelDto } from '../../client/dto/channel-dto';
@Component({
  imports: [],
  selector: 'app-information',
  styleUrl: './information.css',
  templateUrl: './information.html',
})
export class Information {
  private route = inject(ActivatedRoute);

  private _radioService = inject(RadioService);

  item = signal<ChannelDto | ProgramDto | null>(null);

  isProgram = signal(false);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id == null) return;

    const isProgram = this.route.snapshot.queryParamMap.get('isProgram');
    this.isProgram.set(isProgram === 'true');

    if (this.isProgram()) {
      this._radioService.getProgramById(Number(id)).subscribe({
        next: (data) => {
          this.item.set(data.program);
        },
      });
    } else {
      this._radioService.getChannelById(Number(id)).subscribe({
        next: (data) => {
          this.item.set(data.channel);
        }
      });
    }
  }
}
