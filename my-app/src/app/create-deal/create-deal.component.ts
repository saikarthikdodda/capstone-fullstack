import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Deal } from '../deal';

@Component({
  selector: 'app-create-deal',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './create-deal.component.html',
  styleUrl: './create-deal.component.scss'
})
export class CreateDealComponent {
  deal = {
    clientName: '',
    dealType: '',
    sector: '',
    summary: ''
  };

  constructor(
    private dealService: Deal,
    private router: Router
  ) {}


  submit(form: any) {
  if (form.invalid) {
    return; // 🚫 STOP creation
  }

  // ✅ ONLY runs when form is valid
  this.dealService.createDeal(this.deal).subscribe(() => {
    alert('Deal created successfully');
    this.router.navigate(['/dashboard/deals']);
  });
}

}
