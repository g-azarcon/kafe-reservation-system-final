import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatNativeDateModule } from '@angular/material/core';
import { DateFilterService } from '../../../core/date-filter';
import { DateRange } from '../../interfaces/date-range';

@Component({
  selector: 'datepicker',
  standalone: true,
  imports: [
    CommonModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatNativeDateModule
  ],
  templateUrl: './datepicker.html',
  styleUrls: ['./datepicker.scss']
})
export class DatepickerComponent {
  @Input() selectedDate: Date | null = new Date(2025, 6, 24); // Default to July 24, 2025
  @Output() dateChange = new EventEmitter<Date>();

  minDate: Date = new Date(2025, 0, 1);
  maxDate: Date = new Date(2025, 6, 31);

  constructor(private dateFilterService: DateFilterService) {}

  dateFilter = (date: Date | null): boolean => {
    const range: DateRange = { 
      start: new Date(2025, 6, 24), 
      end: new Date(2025, 6, 31) 
    };
    
    return this.dateFilterService.isEnabled(date, range);
  };

  onDateChange(event: any): void {
    this.dateChange.emit(event.value);
  }
}