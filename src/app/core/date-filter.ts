import { Injectable } from '@angular/core';
import { DateRange } from '../shared/interfaces/date-range';

@Injectable({
  providedIn: 'root'
})
export class DateFilterService {
  isEnabled(date: Date | null, range: DateRange): boolean {
    if (!date) return false;
    return date >= range.start && date <= range.end;
  }
}
