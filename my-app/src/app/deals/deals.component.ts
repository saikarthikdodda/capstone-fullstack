import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Deal } from '../deal';
import { AuthService } from '../auth.service';
import { concatMap, from, Observable } from 'rxjs';

@Component({
  selector: 'app-deals',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './deals.component.html',
  styleUrl: './deals.component.scss'
})
export class DealsComponent implements OnInit{
   deals: any[] = [];

  editId: string | null = null;

  editedStage = '';
  editedValue!: number;
  editedType = '';
  editedSector = '';
  editedSummary = '';

  newNote = '';
  noteDealId: string | null = null;

  stages = [
    'PROSPECT',
    'UNDER_EVALUATION',
    'TERMSHEET_SUBMITTED',
    'CLOSED',
    'LOST'
  ];

  dealTypes = ['M&A', 'Equity Financing', 'Debt Financing'];

  constructor(
    private dealService: Deal,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDeals();
  }

  loadDeals() {
    this.dealService.getAllDeals().subscribe({
      next: data => this.deals = data,
      error: err => console.error('Load failed', err)
    });
  }

  isAdmin(): boolean {
    return this.auth.getRole() === 'ADMIN';
  }

 edit(deal: any) {
  this.editId = deal.id;
  this.editedStage = deal.currentStage;
  this.editedValue = Number(deal.dealValue);
  this.editedType = deal.dealType;
  this.editedSector = deal.sector;
  this.editedSummary = deal.summary;
}

  cancel() {
    this.editId = null;
  }

  save(deal: any) {
  const operations: (() => Observable<any>)[] = [];

  // STAGE (ADMIN + USER)
  if (this.editedStage !== deal.currentStage) {
    operations.push(() =>
      this.dealService.updateStage(deal.id, this.editedStage)
    );
  }

  // VALUE (ADMIN ONLY)
  if (this.isAdmin() && this.editedValue !== deal.dealValue) {
    operations.push(() =>
      this.dealService.updateValue(deal.id, this.editedValue)
    );
  }

  // TYPE
  if (this.editedType !== deal.dealType) {
    operations.push(() =>
      this.dealService.updateType(deal.id, this.editedType)
    );
  }

  // SECTOR
  if (this.editedSector !== deal.sector) {
    operations.push(() =>
      this.dealService.updateSector(deal.id, this.editedSector)
    );
  }

  // SUMMARY
  if (this.editedSummary !== deal.summary) {
    operations.push(() =>
      this.dealService.updateSummary(deal.id, this.editedSummary)
    );
  }

  if (operations.length === 0) {
    this.editId = null;
    return;
  }

  from(operations)
    .pipe(concatMap(op => op()))
    .subscribe({
      next: () => {},
      complete: () => {
        this.editId = null;
        this.loadDeals(); // ✅ ALL updates reflected
      },
      error: err => console.error('Update failed', err)
    });
}



  delete(id: string) {
    if (!confirm('Are you sure?')) return;
    this.dealService.deleteDeal(id).subscribe(() => this.loadDeals());
  }

  openNote(dealId: string) {
    this.noteDealId = dealId;
    this.newNote = '';
  }

  cancelNote() {
    this.noteDealId = null;
    this.newNote = '';
  }

  saveNote(deal: any) {
    if (!this.newNote.trim()) return;

    this.dealService.addNote(deal.id, {
      userId: this.auth.getUserId(),
      note: this.newNote
    }).subscribe(() => {
      this.cancelNote();
      this.loadDeals();
    });
  }
}
